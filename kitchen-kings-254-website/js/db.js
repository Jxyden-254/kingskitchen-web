/* =====================================================================
   KK254 DATA LAYER
   One simple API used by every page. Automatically uses Firebase if
   js/firebase-config.js has been filled in; otherwise falls back to
   this browser's localStorage so the site still works immediately.
   ===================================================================== */

(function(){
  const LS_KEYS = {
    visitors: 'kk254_visitors',
    bookings: 'kk254_bookings',
    inquiries: 'kk254_inquiries',
    gallery: 'kk254_gallery',
    session: 'kk254_session_counted'
  };

  function lsGet(key, fallback){
    try{ const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch(e){ return fallback; }
  }
  function lsSet(key, value){
    try{ localStorage.setItem(key, JSON.stringify(value)); }catch(e){}
  }
  function uid(){
    return Date.now().toString(36) + Math.random().toString(36).slice(2,8);
  }

  const cfg = window.KK254_FIREBASE_CONFIG || {};
  const firebaseReady =
    typeof firebase !== 'undefined' &&
    cfg.apiKey && cfg.apiKey !== 'REPLACE_ME' &&
    cfg.projectId && cfg.projectId !== 'REPLACE_ME';

  let db = null;
  if (firebaseReady){
    try{
      if (!firebase.apps.length) firebase.initializeApp(cfg);
      db = firebase.firestore();
    }catch(e){
      console.warn('Firebase init failed, falling back to local storage.', e);
    }
  }

  const usingFirebase = !!db;

  /* ---------------- VISITORS ---------------- */
  function incrementVisitor(){
    if (sessionStorage.getItem(LS_KEYS.session)) return; // count once per visit
    sessionStorage.setItem(LS_KEYS.session, '1');

    if (usingFirebase){
      const ref = db.collection('meta').doc('visitors');
      ref.set({ count: firebase.firestore.FieldValue.increment(1) }, { merge:true });
    } else {
      const n = lsGet(LS_KEYS.visitors, 0) + 1;
      lsSet(LS_KEYS.visitors, n);
    }
  }

  function watchVisitorCount(cb){
    if (usingFirebase){
      return db.collection('meta').doc('visitors').onSnapshot(doc=>{
        cb((doc.data() && doc.data().count) || 0);
      });
    } else {
      cb(lsGet(LS_KEYS.visitors, 0));
      return function unsubscribe(){};
    }
  }

  /* ---------------- GENERIC COLLECTION HELPERS ---------------- */
  function addDoc(collectionName, data){
    const record = Object.assign({}, data, {
      createdAt: usingFirebase ? firebase.firestore.FieldValue.serverTimestamp() : new Date().toISOString(),
      status: data.status || 'new'
    });
    if (usingFirebase){
      return db.collection(collectionName).add(record);
    } else {
      const key = LS_KEYS[collectionName];
      const list = lsGet(key, []);
      record.id = uid();
      record.createdAt = new Date().toISOString();
      list.unshift(record);
      lsSet(key, list);
      return Promise.resolve(record);
    }
  }

  function watchCollection(collectionName, cb){
    if (usingFirebase){
      return db.collection(collectionName).orderBy('createdAt','desc').onSnapshot(snap=>{
        const items = [];
        snap.forEach(doc=> items.push(Object.assign({id:doc.id}, doc.data())));
        cb(items);
      }, err=>{
        console.warn('watchCollection error', err);
        cb([]);
      });
    } else {
      const key = LS_KEYS[collectionName];
      cb(lsGet(key, []));
      return function unsubscribe(){};
    }
  }

  function updateDoc(collectionName, id, changes){
    if (usingFirebase){
      return db.collection(collectionName).doc(id).update(changes);
    } else {
      const key = LS_KEYS[collectionName];
      const list = lsGet(key, []);
      const idx = list.findIndex(i=>i.id===id);
      if (idx > -1){ list[idx] = Object.assign({}, list[idx], changes); lsSet(key, list); }
      return Promise.resolve();
    }
  }

  function deleteDocRecord(collectionName, id){
    if (usingFirebase){
      return db.collection(collectionName).doc(id).delete();
    } else {
      const key = LS_KEYS[collectionName];
      const list = lsGet(key, []).filter(i=>i.id!==id);
      lsSet(key, list);
      return Promise.resolve();
    }
  }

  /* ---------------- GALLERY (images as base64 data URLs) ---------------- */
  function addGalleryImage(dataUrl, caption){
    return addDoc('gallery', { url: dataUrl, caption: caption || '' });
  }

  /* ---------------- PUBLIC API ---------------- */
  window.KK254DB = {
    usingFirebase: usingFirebase,
    incrementVisitor,
    watchVisitorCount,
    addBooking: (data)=> addDoc('bookings', data),
    watchBookings: (cb)=> watchCollection('bookings', cb),
    updateBooking: (id, changes)=> updateDoc('bookings', id, changes),
    deleteBooking: (id)=> deleteDocRecord('bookings', id),
    addInquiry: (data)=> addDoc('inquiries', data),
    watchInquiries: (cb)=> watchCollection('inquiries', cb),
    updateInquiry: (id, changes)=> updateDoc('inquiries', id, changes),
    deleteInquiry: (id)=> deleteDocRecord('inquiries', id),
    addGalleryImage,
    watchGallery: (cb)=> watchCollection('gallery', cb),
    deleteGalleryImage: (id)=> deleteDocRecord('gallery', id)
  };
})();
