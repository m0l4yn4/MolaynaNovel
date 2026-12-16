/* === ใส่ค่าจาก Supabase (Project Settings > API) === */
const SUPABASE_URL='https://iauxjtwkssbugwaibplf.supabase.co', SUPABASE_KEY='sb_publishable_x79uMETISmaVci-1-XSbPw_A-kPjcDL';
/* ============================================== */
const GENRES=['แฟนตาซี','โรแมนติก','สืบสวน/ระทึกขวัญ','ไซไฟ','สยองขวัญ','ดราม่า','ผจญภัย','แอคชัน','ตลก','ย้อนยุค','เทพเซียน','สะท้อนสังคม','ชีวิต','รั้วโรงเรียน','การเมือง','กำลังภายใน','ลึกลับ','จีนโบราณ','ชิงไหวชิงพริบ','อาชญากรรม','วาย','ติดเรท','ตะวันตก','ระบบ/เกิดใหม่','เกมออนไลน์','สโลว์ไลฟ์/ทำฟาร์ม/ค้าขาย','อื่น ๆ'];
const LANGS=['ไทย','ລາວ','English','中文','日本語','한국어','Español','Français','อื่น ๆ'];
const P={book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',star:'<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',msg:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',left:'<path d="M19 12H5M12 19l-7-7 7-7"/>',right:'<path d="M5 12h14M12 5l7 7-7 7"/>',plus:'<path d="M12 5v14M5 12h14"/>',trash:'<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',check:'<path d="M20 6L9 17l-5-5"/>',login:'<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3"/>',out:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',x:'<path d="M18 6L6 18M6 6l12 12"/>',alert:'<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',search:'<circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/>',bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/>',bookmark:'<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',edit:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',trophy:'<path d="M6 9H4a2 2 0 0 1-2-2V5h4M18 9h2a2 2 0 0 0 2-2V5h-4M6 3h12v6a6 6 0 0 1-12 0zM12 15v4M8 21h8"/>',home:'<path d="M3 11l9-8 9 8M5 10v10h14V10"/>',send:'<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>'};
const I=n=>{const s=document.createElement('span');s.className='i';s.innerHTML=`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${P[n]}</svg>`;return s};
function h(t,p,...k){const e=document.createElement(t);let v0;for(const[a,v]of Object.entries(p||{})){if(a==='class')e.className=v;else if(a==='value')v0=v;else if(a.startsWith('on'))e[a]=v;else if(v!=null&&v!==false)e.setAttribute(a,a==='placeholder'||a==='title'?tr(v):v)}k.flat().forEach(c=>{if(c!=null&&c!==false)e.append(c.nodeType?c:document.createTextNode(typeof c==='string'?tr(c):c))});if(v0!==undefined)e.value=v0;return e}
const B=(t,ic,fn,c)=>h('button',{class:c||'',onclick:async e=>{const b=e.currentTarget;if(!fn||b.classList.contains('busy'))return;b.classList.add('busy');const n0=runN;let r;try{r=fn(e);if(r&&r.then)await r}catch(x){}if(!(r&&r.then)&&runN===n0)setTimeout(()=>b.classList.remove('busy'),200)}},ic?I(ic):null,t);
const fmt=t=>t?new Date(t).toLocaleDateString(lang==='lo'?'lo-LA':'th-TH',{day:'numeric',month:'short',year:'numeric'}):'-';
const ls={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
let lang=(()=>{const q=new URLSearchParams(location.search).get('lang');if(q==='lo'||q==='th'){ls.set('lang',q);return q}return ls.get('lang')==='lo'?'lo':'th'})();
const D={
'โพสต์นิยายใหม่':'ໂພສຕ໌ນິຍາຍໃໝ່',
'ชื่อเรื่อง':'ຊື່ເລື່ອງ',
'เรื่องย่อ':'ເລື່ອງຫຍໍ້',
'สร้างนิยาย':'ສ້າງນິຍາຍ',
'ยังไม่มีนิยาย':'ຍັງບໍ່ມີນິຍາຍ',
' ตอน':' ຕອນ',
'จบแล้ว':'ຈົບແລ້ວ',
'กำลังเขียน':'ກຳລັງຂຽນ',
'เริ่ม ':'ເລີ່ມ ',
' · อัปเดตล่าสุด ':' · ອັບເດດຫຼ້າສຸດ ',
' · จบ ':' · ຈົບ ',
'กลับ':'ກັບຄືນ',
'ภาษา: ':'ພາສາ: ',
'เริ่มลง ':'ເລີ່ມລົງ ',
' · โพสต์ล่าสุด ':' · ໂພສຕ໌ຫຼ້າສຸດ ',
' · วันที่จบ ':' · ວັນທີຈົບ ',
' คะแนนรวมทุกตอน':' ຄະແນນລວມທຸກຕອນ',
'เพิ่มตอนใหม่':'ເພີ່ມຕອນໃໝ່',
'เปลี่ยนเป็นกำลังเขียน':'ປ່ຽນເປັນກຳລັງຂຽນ',
'ทำเครื่องหมายว่าจบแล้ว':'ໝາຍວ່າຈົບແລ້ວ',
'ตอนที่ ':'ຕອນທີ ',
'ชื่อตอน':'ຊື່ຕອນ',
'เนื้อหา…':'ເນື້ອໃນ…',
'โพสต์ตอนนี้':'ໂພສຕ໌ຕອນນີ້',
'ใส่ชื่อตอนและเนื้อหา':'ໃສ່ຊື່ຕອນແລະເນື້ອໃນ',
'สารบัญ':'ສາລະບານ',
'ยังไม่มีตอน':'ຍັງບໍ່ມີຕອນ',
' คอมเมนต์':' ຄອມເມັ້ນ',
'คอมเมนต์รวมของเรื่อง':'ຄອມເມັ້ນລວມຂອງເລື່ອງ',
'ตอนก่อนหน้า':'ຕອນກ່ອນໜ້າ',
'ตอนถัดไป':'ຕອນຖັດໄປ',
'ลงเมื่อ ':'ລົງເມື່ອ ',
'คอมเมนต์ตอนนี้':'ຄອມເມັ້ນຕອນນີ້',
'ยังไม่มีคอมเมนต์ มาเป็นคนแรกได้เลย':'ຍັງບໍ່ມີຄອມເມັ້ນ ມາເປັນຄົນທຳອິດໄດ້ເລີຍ',
'ไม่ล็อกอินก็คอมเมนต์ได้ แค่ใส่ชื่อเล่น (ถ้าล็อกอิน ชื่อจะมีเครื่องหมายยืนยัน)':'ບໍ່ເຂົ້າສູ່ລະບົບກໍຄອມເມັ້ນໄດ້ ພຽງແຕ່ໃສ່ຊື່ຫຼິ້ນ (ຖ້າເຂົ້າສູ່ລະບົບ ຊື່ຈະມີເຄື່ອງໝາຍຢືນຢັນ)',
'ชื่อเล่น (ไม่เกิน 30 ตัวอักษร)':'ຊື່ຫຼິ້ນ (ບໍ່ເກີນ 30 ຕົວອັກສອນ)',
'เขียนคอมเมนต์…':'ຂຽນຄອມເມັ້ນ…',
'ส่งคอมเมนต์':'ສົ່ງຄອມເມັ້ນ',
'คอมเมนต์ในชื่อ ':'ຄອມເມັ້ນໃນຊື່ ',
'ใส่ชื่อเล่นและข้อความก่อน':'ໃສ່ຊື່ຫຼິ້ນແລະຂໍ້ຄວາມກ່ອນ',
'สมาชิกที่ล็อกอิน':'ສະມາຊິກທີ່ເຂົ້າສູ່ລະບົບ',
'ลบ':'ລຶບ',
'ประเภท (เลือกได้หลายอัน)':'ປະເພດ (ເລືອກໄດ້ຫຼາຍອັນ)',
'ใส่ชื่อเรื่อง':'ໃສ່ຊື່ເລື່ອງ',
'เลือกประเภทอย่างน้อย 1 อย่าง':'ເລືອກປະເພດຢ່າງໜ້ອຍ 1 ຢ່າງ',
'ทำรายการไม่สำเร็จ: ':'ດຳເນີນການບໍ່ສຳເລັດ: ',
'โหลดข้อมูลไม่สำเร็จ: ':'ໂຫຼດຂໍ້ມູນບໍ່ສຳເລັດ: ',
'ออกจากระบบ':'ອອກຈາກລະບົບ',
'เข้าสู่ระบบ':'ເຂົ້າສູ່ລະບົບ',
'สมัครสมาชิก':'ສະໝັກສະມາຊິກ',
'ชื่อที่ใช้แสดง':'ຊື່ທີ່ໃຊ້ສະແດງ',
'อีเมล':'ອີເມລ',
'รหัสผ่าน (อย่างน้อย 6 ตัว)':'ລະຫັດຜ່ານ (ຢ່າງໜ້ອຍ 6 ຕົວ)',
'สมัครและเข้าสู่ระบบ':'ສະໝັກແລະເຂົ້າສູ່ລະບົບ',
'มีบัญชีแล้ว? เข้าสู่ระบบ':'ມີບັນຊີແລ້ວ? ເຂົ້າສູ່ລະບົບ',
'ยังไม่มีบัญชี? สมัครสมาชิก':'ຍັງບໍ່ມີບັນຊີ? ສະໝັກສະມາຊິກ',
'ใส่ชื่อที่ใช้แสดง':'ໃສ່ຊື່ທີ່ໃຊ້ສະແດງ',
'สมัครแล้ว กรุณายืนยันอีเมลก่อนเข้าสู่ระบบ':'ສະໝັກແລ້ວ ກະລຸນາຢືນຢັນອີເມລກ່ອນເຂົ້າສູ່ລະບົບ',
'แฟนตาซี':'ແຟນຕາຊີ',
'โรแมนติก':'ໂຣແມນຕິກ',
'สืบสวน/ระทึกขวัญ':'ສືບສວນ/ລະທຶກຂວັນ',
'ไซไฟ':'ໄຊຟາຍ',
'สยองขวัญ':'ສຍອງຂວັນ',
'ดราม่า':'ດຣາມາ',
'ผจญภัย':'ຜະຈົນໄພ',
'แอคชัน':'ແອັກຊັນ',
'ตลก':'ຕະຫຼົກ',
'ย้อนยุค':'ຍ້ອນຍຸກ',
'อื่น ๆ':'ອື່ນໆ',
'ไทย':'ໄທ',
'ให้ค้นหาเจอใน Google':'ໃຫ້ຄົ້ນຫາເຈີໃນ Google',
'สร้างไฟล์ sitemap.xml แล้วอัปโหลดไว้ข้าง index.html ใน GitHub จากนั้นส่งใน Google Search Console':'ສ້າງໄຟລ໌ sitemap.xml ແລ້ວອັບໂຫຼດໄວ້ຂ້າງ index.html ໃນ GitHub ຈາກນັ້ນສົ່ງໃນ Google Search Console',
'สร้างไฟล์ sitemap.xml':'ສ້າງໄຟລ໌ sitemap.xml',
'สร้างไฟล์แล้ว · ':'ສ້າງໄຟລ໌ແລ້ວ · ',
'เทพเซียน':'ເທບເຊຍນ',
'สะท้อนสังคม':'ສະທ້ອນສັງຄົມ',
'ชีวิต':'ຊີວິດ',
'รั้วโรงเรียน':'ຮົ້ວໂຮງຮຽນ',
'การเมือง':'ການເມືອງ',
'กำลังภายใน':'ກຳລັງພາຍໃນ',
'ลึกลับ':'ລຶກລັບ',
'จีนโบราณ':'ຈີນບູຮານ',
'ชิงไหวชิงพริบ':'ແຂ່ງຂັນສະຕິປັນຍາ',
'อาชญากรรม':'ອາຊະຍາກຳ',
'วาย':'ວາຍ',
'ติดเรท':'ຕິດເຣດ (18+)',
'ตะวันตก':'ຕາເວັນຕົກ',
'ระบบ/เกิดใหม่':'ລະບົບ/ເກີດໃໝ່',
'เกมออนไลน์':'ເກມອອນລາຍ',
'สโลว์ไลฟ์/ทำฟาร์ม/ค้าขาย':'ສະໂລວ໌ໄລຟ໌/ເຮັດສວນ/ຄ້າຂາຍ',
'วันที่ลงตอนใหม่ประจำสัปดาห์ (ไม่บังคับ)':'ວັນທີ່ລົງຕອນໃໝ່ປະຈຳອາທິດ (ບໍ່ບັງຄັບ)',
'เวลาที่ลง (ไม่บังคับ)':'ເວລາທີ່ລົງ (ບໍ່ບັງຄັບ)',
'ตารางลงประจำสัปดาห์':'ຕາຕະລາງລົງປະຈຳອາທິດ',
'สัปดาห์ละ ':'ອາທິດລະ ',
' · เวลา ':' · ເວລາ ',
' น.':' ໂມງ',
'ช่วงที่ผ่านมามักลงวัน: ':'ຊ່ວງທີ່ຜ່ານມາມັກລົງວັນ: ',
'เนื้อหาสำหรับผู้ใหญ่ (18+)':'ເນື້ອໃນສຳລັບຜູ້ໃຫຍ່ (18+)',
'นิยายเรื่องนี้ถูกระบุว่า "ติดเรท" อาจมีเนื้อหาที่ไม่เหมาะกับเด็กและเยาวชน กรุณายืนยันว่าคุณอายุ 18 ปีขึ้นไปก่อนอ่านต่อ':'ນິຍາຍເລື່ອງນີ້ຖືກລະບຸວ່າ "ຕິດເຣດ" ອາດມີເນື້ອໃນທີ່ບໍ່ເໝາະກັບເດັກແລະເຍົາວະຊົນ ກະລຸນາຢືນຢັນວ່າເຈົ້າອາຍຸ 18 ປີຂຶ້ນໄປກ່ອນອ່ານຕໍ່',
'ฉันอายุ 18 ปีขึ้นไป อ่านต่อ':'ຂ້ອຍອາຍຸ 18 ປີຂຶ້ນໄປ ອ່ານຕໍ່',
'ย้อนกลับ':'ຍ້ອນກັບ',
'กรอกอีเมลและรหัสผ่าน':'ກອກອີເມລແລະລະຫັດຜ່ານ','กรุณากรอกรหัสผ่าน (อย่างน้อย 6 ตัว)':'ກະລຸນາກອກລະຫັດຜ່ານ (ຢ່າງໜ້ອຍ 6 ຕົວ)',
'ลืมรหัสผ่าน':'ລືມລະຫັດຜ່ານ',
'ลืมรหัสผ่าน?':'ລືມລະຫັດຜ່ານບໍ?',
'ใส่อีเมลที่สมัครไว้ เราจะส่งโค้ดไปให้':'ໃສ່ອີເມລທີ່ສະໝັກໄວ້ ພວກເຮົາຈະສົ່ງລະຫັດໄປໃຫ້',
'ส่งโค้ด':'ສົ່ງລະຫັດ',
'เราส่งโค้ดไปที่อีเมลของคุณแล้ว ใส่โค้ดและตั้งรหัสผ่านใหม่':'ພວກເຮົາສົ່ງລະຫັດໄປທີ່ອີເມລຂອງເຈົ້າແລ້ວ ໃສ່ລະຫັດແລະຕັ້ງລະຫັດຜ່ານໃໝ່',
'รหัสผ่านใหม่ (อย่างน้อย 6 ตัว)':'ລະຫັດຜ່ານໃໝ່ (ຢ່າງໜ້ອຍ 6 ຕົວ)',
'เปลี่ยนรหัสผ่าน':'ປ່ຽນລະຫັດຜ່ານ',
'เปลี่ยนรหัสผ่านแล้ว':'ປ່ຽນລະຫັດຜ່ານແລ້ວ',
'กรอกอีเมลก่อน':'ກອກອີເມລກ່ອນ',
'กลับไปเข้าสู่ระบบ':'ກັບໄປເຂົ້າສູ່ລະບົບ',
'รหัสผ่านใหม่ต้องไม่ซ้ำกับรหัสเดิม':'ລະຫັດຜ່ານໃໝ່ຕ້ອງບໍ່ຊ້ຳກັບລະຫັດເດີມ',
'ตารางการลง (7 วันล่าสุด)':'ຕາຕະລາງການລົງ (7 ວັນຫຼ້າສຸດ)',
'ลง ':'ລົງ ',
' ใน 7 วันที่ผ่านมา':' ໃນ 7 ວັນທີ່ຜ່ານມາ',
'ตั้งเวลาโพสต์อัตโนมัติ (ไม่บังคับ)':'ຕັ້ງເວລາໂພສຕ໌ອັດຕະໂນມັດ (ບໍ່ບັງຄັບ)',
'บันทึกและตั้งเวลา':'ບັນທຶກແລະຕັ້ງເວລາ',
'เลือกวันและเวลาก่อน':'ເລືອກວັນແລະເວລາກ່ອນ',
'เวลาต้องเป็นอนาคต':'ເວລາຕ້ອງເປັນອະນາຄົດ',
'ตั้งเวลา: ':'ຕັ້ງເວລາ: ',
'ตั้งเวลาไว้: ':'ຕັ້ງເວລາໄວ້: ',
'ยังไม่ได้ตั้งเวลาโพสต์':'ຍັງບໍ່ໄດ້ຕັ້ງເວລາໂພສຕ໌',
'บันทึกเวลา':'ບັນທຶກເວລາ',
'ยกเลิกการตั้งเวลา':'ຍົກເລີກການຕັ້ງເວລາ',
'เว็บจะโพสต์ให้อัตโนมัติภายใน 1 นาทีหลังถึงเวลา':'ເວັບຈະໂພສຕ໌ໃຫ້ອັດຕະໂນມັດພາຍໃນ 1 ນາທີຫຼັງຮອດເວລາ',
'ฉันเป็นผู้เขียนนิยายเรื่องนี้เอง หรือได้รับอนุญาตจากเจ้าของลิขสิทธิ์ และไม่ได้คัดลอกมาจากที่อื่น':'ຂ້ອຍເປັນຜູ້ຂຽນນິຍາຍເລື່ອງນີ້ເອງ ຫຼືໄດ້ຮັບອະນຸຍາດຈາກເຈົ້າຂອງລິຂະສິດ ແລະບໍ່ໄດ້ຄັດລອກມາຈາກບ່ອນອື່ນ',
'ต้องยอมรับข้อตกลงเรื่องลิขสิทธิ์ก่อน':'ຕ້ອງຍອມຮັບຂໍ້ຕົກລົງເລື່ອງລິຂະສິດກ່ອນ',
'เนื้อหานี้ซ้ำกับนิยายเรื่องอื่นในเว็บ ไม่สามารถโพสต์ได้':'ເນື້ອໃນນີ້ຊ້ຳກັບນິຍາຍເລື່ອງອື່ນໃນເວັບ ບໍ່ສາມາດໂພສຕ໌ໄດ້',
'รายงานเนื้อหา':'ລາຍງານເນື້ອໃນ',
'บอกเหตุผลที่คิดว่าละเมิดลิขสิทธิ์หรือไม่เหมาะสม ผู้ดูแลจะตรวจสอบ':'ບອກເຫດຜົນທີ່ຄິດວ່າລະເມີດລິຂະສິດຫຼືບໍ່ເໝາະສົມ ຜູ້ດູແລຈະກວດສອບ',
'อธิบายสั้นๆ เช่น คัดลอกมาจากเรื่อง… / ลิงก์ต้นฉบับ':'ອະທິບາຍສັ້ນໆ ເຊັ່ນ ຄັດລອກມາຈາກເລື່ອງ… / ລິ້ງຕົ້ນສະບັບ',
'ส่งรายงาน':'ສົ່ງລາຍງານ',
'ส่งรายงานแล้ว ขอบคุณที่ช่วยดูแลเว็บ':'ສົ່ງລາຍງານແລ້ວ ຂອບໃຈທີ່ຊ່ວຍດູແລເວັບ',
'นิยายนี้ถูกซ่อนจากสาธารณะโดยผู้ดูแล':'ນິຍາຍນີ້ຖືກຊ່ອນຈາກສາທາລະນະໂດຍຜູ້ດູແລ',
'เหตุผล: ':'ເຫດຜົນ: ',
'เลิกซ่อนนิยาย':'ເລີກຊ່ອນນິຍາຍ',
'เลิกซ่อนนิยายนี้?':'ເລີກຊ່ອນນິຍາຍນີ້ບໍ?',
'ซ่อนนิยายนี้':'ຊ່ອນນິຍາຍນີ້',
'ระงับผู้เขียน':'ລະງັບຜູ້ຂຽນ',
'ซ่อนนิยาย':'ຊ່ອນນິຍາຍ',
'ซ่อนนิยายนี้จากสาธารณะ':'ຊ່ອນນິຍາຍນີ້ຈາກສາທາລະນະ',
'เหตุผล (ผู้เขียนจะเห็นข้อความนี้)':'ເຫດຜົນ (ຜູ້ຂຽນຈະເຫັນຂໍ້ຄວາມນີ້)',
'เหตุผล (ผู้ใช้จะเห็นข้อความนี้)':'ເຫດຜົນ (ຜູ້ໃຊ້ຈະເຫັນຂໍ້ຄວາມນີ້)',
'ระงับ/แบนบัญชี: ':'ລະງັບ/ແບນບັນຊີ: ',
'เหตุผล':'ເຫດຜົນ',
'ระยะเวลา':'ໄລຍະເວລາ',
'ถาวร':'ຖາວອນ',
' ซ่อนนิยายทั้งหมดของผู้ใช้นี้ด้วย':' ຊ່ອນນິຍາຍທັງໝົດຂອງຜູ້ໃຊ້ນີ້ດ້ວຍ',
'บัญชีของคุณถูกระงับชั่วคราวถึง ':'ບັນຊີຂອງເຈົ້າຖືກລະງັບຊົ່ວຄາວເຖິງ ',
'บัญชีของคุณถูกแบนถาวร':'ບັນຊີຂອງເຈົ້າຖືກແບນຖາວອນ',
'ปลดแบน':'ປົດແບນ',
'ปลดแบนผู้ใช้นี้?':'ປົດແບນຜູ້ໃຊ້ນີ້ບໍ?',
'ระงับ/แบน':'ລະງັບ/ແບນ',
'ระงับถึง ':'ລະງັບເຖິງ ',
'แบนถาวร':'ແບນຖາວອນ',
' · เหตุผล: ':' · ເຫດຜົນ: ',
'รายงานที่รอตรวจ':'ລາຍງານທີ່ລໍຖ້າກວດ',
'ไม่มีรายงานที่รอตรวจ':'ບໍ່ມີລາຍງານທີ່ລໍຖ້າກວດ',
'ผู้รายงาน: ':'ຜູ້ລາຍງານ: ',
'ปิดรายงาน':'ປິດລາຍງານ',
'ผู้ใช้':'ຜູ້ໃຊ້',
'ค้นหาชื่อหรืออีเมลผู้ใช้…':'ຄົ້ນຫາຊື່ຫຼືອີເມລຜູ້ໃຊ້…',
'นิยายที่ถูกซ่อน':'ນິຍາຍທີ່ຖືກຊ່ອນ',
'นิยายที่ยังไม่มีตอน':'ນິຍາຍທີ່ຍັງບໍ່ມີຕອນ',
'พบปัญหาการใช้งานหรือเนื้อหาละเมิดลิขสิทธิ์? ติดต่อ':'ພົບບັນຫາການໃຊ້ງານຫຼືເນື້ອໃນລະເມີດລິຂະສິດ? ຕິດຕໍ່',
'ตกลง':'ຕົກລົງ',
'รหัสผ่านสั้นเกินไป ต้องมีอย่างน้อย 6 ตัวอักษร':'ລະຫັດຜ່ານສັ້ນເກີນໄປ ຕ້ອງມີຢ່າງໜ້ອຍ 6 ຕົວອັກສອນ',
'อีเมลหรือรหัสผ่านไม่ถูกต้อง':'ອີເມລຫຼືລະຫັດຜ່ານບໍ່ຖືກຕ້ອງ',
'ทำรายการถี่เกินไป กรุณารอสักครู่แล้วลองใหม่':'ເຮັດລາຍການຖີ່ເກີນໄປ ກະລຸນາລໍຖ້າຈັກໜ່ອຍແລ້ວລອງໃໝ່',
'รูปแบบอีเมลไม่ถูกต้อง':'ຮູບແບບອີເມລບໍ່ຖືກຕ້ອງ',
'โค้ดไม่ถูกต้องหรือหมดอายุ กรุณาขอโค้ดใหม่':'ລະຫັດບໍ່ຖືກຕ້ອງຫຼືໝົດອາຍຸ ກະລຸນາຂໍລະຫັດໃໝ່',
'อีเมลนี้ยังไม่ได้ยืนยัน':'ອີເມລນີ້ຍັງບໍ່ໄດ້ຢືນຢັນ',
'ไม่มีสิทธิ์ทำรายการนี้ (ต้องเข้าสู่ระบบหรือเป็นเจ้าของเรื่อง)':'ບໍ່ມີສິດເຮັດລາຍການນີ້ (ຕ້ອງເຂົ້າສູ່ລະບົບຫຼືເປັນເຈົ້າຂອງເລື່ອງ)',
'เชื่อมต่ออินเทอร์เน็ตไม่ได้ กรุณาลองใหม่':'ເຊື່ອມຕໍ່ອິນເຕີເນັດບໍ່ໄດ້ ກະລຸນາລອງໃໝ່',
'ระบบปิดรับสมัครชั่วคราว':'ລະບົບປິດຮັບສະໝັກຊົ່ວຄາວ',
'ส่งอีเมลไม่สำเร็จ กรุณาลองใหม่ภายหลัง หรือติดต่อผู้ดูแลเว็บ':'ສົ່ງອີເມລບໍ່ສຳເລັດ ກະລຸນາລອງໃໝ່ພາຍຫຼັງ ຫຼືຕິດຕໍ່ຜູ້ດູແລເວັບ',
'บันทึกฉบับร่าง':'ບັນທຶກສະບັບຮ່າງ','ฉบับร่าง':'ສະບັບຮ່າງ','ยังไม่ได้โพสต์ (คนอื่นมองไม่เห็น)':'ຍັງບໍ່ໄດ້ໂພສຕ໌ (ຄົນອື່ນມອງບໍ່ເຫັນ)',
'ยืนยันอีเมล':'ຢືນຢັນອີເມລ',
'เราส่งโค้ดไปที่อีเมลของคุณแล้ว กรอกโค้ดที่ได้รับเพื่อสมัครให้เสร็จ':'ພວກເຮົາສົ່ງລະຫັດໄປທີ່ອີເມລຂອງເຈົ້າແລ້ວ ກອກລະຫັດທີ່ໄດ້ຮັບເພື່ອສະໝັກໃຫ້ສຳເລັດ',
'โค้ดยืนยัน':'ລະຫັດຢືນຢັນ',
'ยืนยัน':'ຢືນຢັນ',
'ส่งโค้ดอีกครั้ง':'ສົ່ງລະຫັດອີກຄັ້ງ',
'เปลี่ยนอีเมล':'ປ່ຽນອີເມລ',
'กรอกอีเมลและโค้ด':'ກອກອີເມລແລະລະຫັດ',
'อีเมลนี้สมัครไว้แล้ว กรุณาเข้าสู่ระบบ':'ອີເມລນີ້ສະໝັກໄວ້ແລ້ວ ກະລຸນາເຂົ້າສູ່ລະບົບ',
'รอสักครู่ก่อนขอโค้ดใหม่ (ทุก 60 วินาที)':'ລໍຖ້າຈັກໜ່ອຍກ່ອນຂໍລະຫັດໃໝ່ (ທຸກ 60 ວິນາທີ)',
'ส่งโค้ดใหม่แล้ว':'ສົ່ງລະຫັດໃໝ່ແລ້ວ',
'มีโค้ดยืนยันแล้ว? กรอกที่นี่':'ມີລະຫັດຢືນຢັນແລ້ວ? ກອກທີ່ນີ້',
'ส่งโค้ดยืนยันไปที่อีเมล':'ສົ່ງລະຫັດຢືນຢັນໄປທີ່ອີເມລ',
'อ่านได้เลยไม่ต้องล็อกอิน สมัครสมาชิกเพื่อให้ดาวและคอมเมนต์':'ອ່ານໄດ້ເລີຍບໍ່ຕ້ອງເຂົ້າສູ່ລະບົບ ສະໝັກສະມາຊິກເພື່ອໃຫ້ດາວແລະຄອມເມັ້ນ','เข้าสู่ระบบก่อนจึงจะคอมเมนต์ได้':'ເຂົ້າສູ່ລະບົບກ່ອນຈຶ່ງຈະຄອມເມັ້ນໄດ້','เขียนข้อความก่อน':'ຂຽນຂໍ້ຄວາມກ່ອນ','เข้าสู่ระบบเพื่อให้ดาว':'ເຂົ້າສູ່ລະບົບເພື່ອໃຫ້ດາວ','เจ้าของเรื่องให้ดาวตอนของตัวเองไม่ได้':'ເຈົ້າຂອງເລື່ອງໃຫ້ດາວຕອນຂອງຕົນເອງບໍ່ໄດ້',
'ยังไม่มีตอน (ฉบับร่าง)':'ຍັງບໍ່ມີຕອນ (ສະບັບຮ່າງ)',
'นิยายนี้ยังไม่มีตอน คนอื่นจะยังไม่เห็นในรายการ จนกว่าจะลงตอนแรก':'ນິຍາຍນີ້ຍັງບໍ່ມີຕອນ ຄົນອື່ນຈະຍັງບໍ່ເຫັນໃນລາຍການ ຈົນກວ່າຈະລົງຕອນທຳອິດ',
'จัดการเว็บ':'ຈັດການເວັບ',
'เฉพาะผู้ดูแลเว็บ':'ສະເພາະຜູ້ດູແລເວັບ',
'นิยายที่ยังไม่มีตอน (คนอื่นไม่เห็นในรายการ) · ':'ນິຍາຍທີ່ຍັງບໍ່ມີຕອນ (ຄົນອື່ນບໍ່ເຫັນໃນລາຍການ) · ',
'ไม่มีนิยายค้างที่ไม่มีตอน':'ບໍ່ມີນິຍາຍຄ້າງທີ່ບໍ່ມີຕອນ',
'ลบที่เก่ากว่า ':'ລຶບທີ່ເກົ່າກວ່າ ',
' วัน':' ວັນ',
'ลบนิยายว่างทั้งหมดที่เก่ากว่ากำหนด?':'ລຶບນິຍາຍວ່າງທັງໝົດທີ່ເກົ່າກວ່າກຳນົດບໍ?',
'เลื่อนรูปและซูมเพื่อเลือกส่วนที่ต้องการ':'ເລື່ອນຮູບແລະຊູມເພື່ອເລືອກສ່ວນທີ່ຕ້ອງການ','ใช้รูปนี้':'ໃຊ້ຮູບນີ້','ขยายรูป':'ຂະຫຍາຍຮູບ','แตะเพื่อปิด':'ແຕະເພື່ອປິດ',
'ประเภท (เลือกได้หลายอัน หรือพิมพ์เองก็ได้)':'ປະເພດ (ເລືອກໄດ້ຫຼາຍອັນ ຫຼືພິມເອງກໍໄດ້)','พิมพ์ประเภทเองได้ แล้วกด เพิ่ม':'ພິມປະເພດເອງໄດ້ ແລ້ວກົດ ເພີ່ມ',
'พบปัญหาการใช้งาน? ติดต่อ':'ພົບບັນຫາການໃຊ້ງານ? ຕິດຕໍ່',
'เริ่มอ่านเลย':'ເລີ່ມອ່ານເລີຍ',
'โพสต์นิยายของฉัน':'ໂພສຕ໌ນິຍາຍຂອງຂ້ອຍ',
'ทำอะไรได้บ้าง':'ເຮັດຫຍັງໄດ້ແດ່',
'อ่านฟรี':'ອ່ານຟຣີ',
'ไม่ต้องล็อกอินก็อ่าน ให้ดาว และคอมเมนต์ได้':'ບໍ່ຕ້ອງເຂົ້າສູ່ລະບົບກໍອ່ານ ໃຫ້ດາວ ແລະຄອມເມັ້ນໄດ້',
'เขียนและลงนิยายของคุณ':'ຂຽນແລະລົງນິຍາຍຂອງເຈົ້າ',
'สมัครสมาชิกแล้วลงนิยายเป็นตอน ใส่ปก แก้ไขได้ตลอด และต่อภาคใหม่ได้':'ສະໝັກສະມາຊິກແລ້ວລົງນິຍາຍເປັນຕອນ ໃສ່ປົກ ແກ້ໄຂໄດ້ຕະຫຼອດ ແລະຕໍ່ພາກໃໝ່ໄດ້',
'ติดตามตอนใหม่':'ຕິດຕາມຕອນໃໝ່',
'กดติดตามเรื่องโปรด แล้วดูตอนใหม่ได้ที่เมนู':'ກົດຕິດຕາມເລື່ອງທີ່ມັກ ແລ້ວເບິ່ງຕອນໃໝ່ໄດ້ທີ່ເມນູ',
'ดูเรื่องยอดฮิตประจำสัปดาห์ เรื่องที่คนอ่านมากสุด และคะแนนสูงสุด':'ເບິ່ງເລື່ອງຍອດນິຍົມປະຈຳອາທິດ ເລື່ອງທີ່ຄົນອ່ານຫຼາຍສຸດ ແລະຄະແນນສູງສຸດ',
'อัปเดตล่าสุด':'ອັບເດດຫຼ້າສຸດ',
'ดูนิยายทั้งหมด':'ເບິ່ງນິຍາຍທັງໝົດ',
'อยากเขียนนิยายของคุณเอง?':'ຢາກຂຽນນິຍາຍຂອງເຈົ້າເອງບໍ?',
'พื้นที่สำหรับคนรักการอ่านและการเขียนนิยาย อ่านฟรี เขียนได้ ต่อภาคได้':'ພື້ນທີ່ສຳລັບຄົນຮັກການອ່ານແລະການຂຽນນິຍາຍ ອ່ານຟຣີ ຂຽນໄດ້ ຕໍ່ພາກໄດ້',
'เมนู':'ເມນູ',
'ตอน':'ຕອນ',
'หน้าแรก':'ໜ້າຫຼັກ',
'จัดอันดับ':'ຈັດອັນດັບ',
'ค้นหา':'ຄົ້ນຫາ',
'ที่ติดตาม':'ທີ່ຕິດຕາມ',
'ยอดฮิตประจำสัปดาห์':'ຍອດນິຍົມປະຈຳອາທິດ',
'คนอ่านมากสุด':'ຄົນອ່ານຫຼາຍສຸດ',
'คะแนนสูงสุด':'ຄະແນນສູງສຸດ',
'ผู้ติดตามมากสุด':'ຜູ້ຕິດຕາມຫຼາຍສຸດ',
' ครั้ง':' ຄັ້ງ',
' ผู้ติดตาม':' ຜູ້ຕິດຕາມ',
'ยังไม่มีข้อมูลอันดับ':'ຍັງບໍ່ມີຂໍ້ມູນອັນດັບ',
'ค้นหานิยายหรือผู้เขียน…':'ຄົ້ນຫານິຍາຍຫຼືຜູ້ຂຽນ…',
'ผู้เขียน':'ຜູ້ຂຽນ',
'นิยาย':'ນິຍາຍ',
'ไม่พบผลลัพธ์':'ບໍ່ພົບຜົນລັບ',
'นิยายของผู้เขียน':'ນິຍາຍຂອງຜູ້ຂຽນ',
'ติดตาม':'ຕິດຕາມ',
'กำลังติดตาม':'ກຳລັງຕິດຕາມ',
'เข้าสู่ระบบเพื่อติดตาม':'ເຂົ້າສູ່ລະບົບເພື່ອຕິດຕາມ',
'ตอนใหม่ ':'ຕອນໃໝ່ ',
'ยังไม่ได้ติดตามเรื่องไหน กดติดตามที่หน้านิยายเพื่อรับแจ้งเตือนตอนใหม่':'ຍັງບໍ່ໄດ້ຕິດຕາມເລື່ອງໃດ ກົດຕິດຕາມທີ່ໜ້ານິຍາຍເພື່ອຮັບແຈ້ງເຕືອນຕອນໃໝ່',
'เข้าสู่ระบบเพื่อดูเรื่องที่ติดตาม':'ເຂົ້າສູ່ລະບົບເພື່ອເບິ່ງເລື່ອງທີ່ຕິດຕາມ',
'แก้ไข':'ແກ້ໄຂ',
'บันทึก':'ບັນທຶກ',
'ยกเลิก':'ຍົກເລີກ',
'แก้ไขข้อมูลเรื่อง':'ແກ້ໄຂຂໍ້ມູນເລື່ອງ',
'ลบนิยายนี้':'ລຶບນິຍາຍນີ້',
'ลบนิยายนี้และทุกตอนถาวร?':'ລຶບນິຍາຍນີ້ແລະທຸກຕອນຖາວອນບໍ?',
'แก้ไขตอนนี้':'ແກ້ໄຂຕອນນີ້',
'ลบตอนนี้':'ລຶບຕອນນີ້',
'ลบตอนนี้ถาวร?':'ລຶບຕອນນີ້ຖາວອນບໍ?',
'ลบคอมเมนต์นี้?':'ລຶບຄອມເມັ້ນນີ້ບໍ?',
'รูปปก (ไม่บังคับ)':'ຮູບປົກ (ບໍ່ບັງຄັບ)',
'เพิ่มประเภทอื่น…':'ເພີ່ມປະເພດອື່ນ…',
'เพิ่ม':'ເພີ່ມ',
'ภาค ':'ພາກ ',
'เพิ่มภาคใหม่':'ເພີ່ມພາກໃໝ່',
'ชื่อภาคใหม่':'ຊື່ພາກໃໝ່',
'สร้างภาคใหม่':'ສ້າງພາກໃໝ່',
'เรื่องนี้มี ':'ເລື່ອງນີ້ມີ ',
' ภาค':' ພາກ',
'ลำดับภาค':'ລຳດັບພາກ',
'ใส่ชื่อเรื่องและเลือกประเภท':'ໃສ່ຊື່ເລື່ອງແລະເລືອກປະເພດ','อ่านและโพสต์นิยายออนไลน์':'ອ່ານແລະໂພສຕ໌ນິຍາຍອອນລາຍ','นิยายทั้งหมด':'ນິຍາຍທັງໝົດ',' เรื่อง':' ເລື່ອງ','ผู้เขียน: ':'ຜູ້ຂຽນ: ','ผู้ดูแลเว็บ':'ຜູ້ດູແລເວັບ','เริ่มลง':'ເລີ່ມລົງ','โพสต์ล่าสุด':'ໂພສຕ໌ຫຼ້າສຸດ','วันที่จบ':'ວັນທີຈົບ','อัปเดต ':'ອັບເດດ ','โดย ':'ໂດຍ ','สมัครสมาชิกหรือเข้าสู่ระบบเพื่อโพสต์นิยายของคุณเอง':'ສະໝັກສະມາຊິກ ຫຼື ເຂົ້າສູ່ລະບົບເພື່ອໂພສຕ໌ນິຍາຍຂອງເຈົ້າເອງ'};
const tr=s=>lang==='lo'&&D[s]||s;
const al=(m,k)=>popup(m,{kind:k||'err'});
const ask=(m,fn)=>popup(m,{kind:'warn',ok:'ยืนยัน',cancel:'ยกเลิก',onOk:fn});
function popup(msg,o={}){const k=o.kind||'info',close=()=>ov.remove();
 const ov=h('div',{class:'ov pop',onclick:e=>{if(e.target===ov&&!o.cancel)close()}},h('div',{class:'card pb '+k,role:'alertdialog'},h('div',{class:'pi'},I(k==='ok'?'check':k==='info'?'bell':'alert')),h('div',{class:'pm'},msg),
  h('div',{class:'row',style:'justify-content:center'},o.cancel?B(o.cancel,null,close):null,B(o.ok||'ตกลง',null,()=>{if(o.onOk&&o.onOk()===false)return;close()},'p'))));
 document.body.append(ov);(ov.querySelector('button:not(.p)')||ov.querySelector('button.p')).focus()}
const friendly=e=>{const m=String(e&&e.message||e),L=[[/requires a valid password/i,'กรุณากรอกรหัสผ่าน (อย่างน้อย 6 ตัว)'],[/different from the old password/i,'รหัสผ่านใหม่ต้องไม่ซ้ำกับรหัสเดิม'],[/duplicate_content/,'เนื้อหานี้ซ้ำกับนิยายเรื่องอื่นในเว็บ ไม่สามารถโพสต์ได้'],[/already registered|already been registered/i,'อีเมลนี้สมัครไว้แล้ว กรุณาเข้าสู่ระบบ'],[/password should be at least|weak password|at least \d+ char/i,'รหัสผ่านสั้นเกินไป ต้องมีอย่างน้อย 6 ตัวอักษร'],[/invalid login credentials/i,'อีเมลหรือรหัสผ่านไม่ถูกต้อง'],[/rate limit|too many requests|security purposes/i,'ทำรายการถี่เกินไป กรุณารอสักครู่แล้วลองใหม่'],[/unable to validate email|invalid format|is invalid|invalid email|valid email|missing email/i,'รูปแบบอีเมลไม่ถูกต้อง'],[/token has expired|invalid.*token|otp/i,'โค้ดไม่ถูกต้องหรือหมดอายุ กรุณาขอโค้ดใหม่'],[/not confirmed/i,'อีเมลนี้ยังไม่ได้ยืนยัน'],[/row-level security|permission denied|violates row/i,'ไม่มีสิทธิ์ทำรายการนี้ (ต้องเข้าสู่ระบบหรือเป็นเจ้าของเรื่อง)'],[/failed to fetch|network/i,'เชื่อมต่ออินเทอร์เน็ตไม่ได้ กรุณาลองใหม่'],[/signups? not allowed|signup is disabled/i,'ระบบปิดรับสมัครชั่วคราว'],[/error sending|smtp/i,'ส่งอีเมลไม่สำเร็จ กรุณาลองใหม่ภายหลัง หรือติดต่อผู้ดูแลเว็บ']],f=L.find(x=>x[0].test(m));return f?f[1]:h('span',{},'ทำรายการไม่สำเร็จ: ',m)};
document.title=tr('Molayna-Novel');document.documentElement.lang=lang;
const loadLao=()=>{if(lang==='lo'&&!document.getElementById('laof')){const l=document.createElement('link');l.id='laof';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Noto+Serif+Lao:wght@400;600&family=Noto+Sans+Lao:wght@400;600&display=swap';document.head.append(l)}};loadLao();
function setLang(v){lang=v;ls.set('lang',v);loadLao();document.title=tr('Molayna-Novel');document.documentElement.lang=v;route()}
const DEV=ls.get('dev')||(()=>{const d=crypto.randomUUID();ls.set('dev',d);return d})();
const chk=r=>{if(r.error)throw r.error;return r.data};
let runN=0;const unbusy=()=>document.querySelectorAll('button.busy').forEach(x=>x.classList.remove('busy'));
const run=async f=>{runN++;try{await f()}catch(e){popup(friendly(e),{kind:'err'})}finally{runN--;if(!runN)unbusy()}};
const avg=l=>l.length?l.reduce((a,r)=>a+r.stars,0)/l.length:0;
const sv=(a,n)=>h('span',{class:'star'},I('star'),a?a.toFixed(1):'–',h('span',{class:'mut'},' ('+n+')'));
const F=(k,ph,tag='input')=>h(tag,{placeholder:ph,value:st.d[k]||'',oninput:e=>st.d[k]=e.target.value});
const flushG=k=>{const v=(st.cg||'').trim().slice(0,24);if(v&&!st.d[k].includes(v)){st.d[k].push(v);st.cg=''}};
const MULTI=(k,o)=>{st.d[k]=st.d[k]||[];const wrap=h('div'),mk=x=>h('button',{type:'button','data-v':x,class:'tg'+(st.d[k].includes(x)?' on':''),onclick:e=>{const a=st.d[k];st.d[k]=a.includes(x)?a.filter(y=>y!==x):[...a,x];e.currentTarget.classList.toggle('on',st.d[k].includes(x))}},x);
 [...o,...st.d[k].filter(x=>!o.includes(x))].forEach(x=>wrap.append(mk(x)));
 const inp=h('input',{placeholder:'พิมพ์ประเภทเองได้ แล้วกด เพิ่ม',style:'margin:0',value:st.cg||'',oninput:e=>st.cg=e.target.value,onkeydown:e=>{if(e.key==='Enter'){e.preventDefault();add()}}}),
 add=()=>{const v=(st.cg||'').trim().slice(0,24);if(!v)return;if(!st.d[k].includes(v))st.d[k].push(v);const b=[...wrap.children].find(c=>c.dataset.v===v);if(b)b.classList.add('on');else wrap.append(mk(v));st.cg='';inp.value=''};
 return h('div',{style:'margin:4px 0 10px'},h('div',{class:'mut'},'ประเภท (เลือกได้หลายอัน หรือพิมพ์เองก็ได้)'),wrap,h('div',{class:'row',style:'flex-wrap:nowrap;gap:8px'},inp,B('เพิ่ม','plus',add)))};
const SEL=(k,o)=>{st.d[k]=st.d[k]||o[0];return h('select',{value:st.d[k],onchange:e=>st.d[k]=e.target.value},o.map(x=>h('option',{value:x},x)))};
let sb,admin=false,user=null,ban=null,st={d:{}};
const canEdit=n=>user&&!ban&&(n.author===user.id||(admin&&!n.author));
const fmtDT=t=>new Date(t).toLocaleString(lang==='lo'?'lo-LA':'th-TH',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
const toLocalInput=t=>{const d=new Date(t);return new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,16)};
const banCard=()=>h('div',{class:'card ban'},I('alert'),h('b',{},ban.until?['บัญชีของคุณถูกระงับชั่วคราวถึง ',fmt(ban.until)]:'บัญชีของคุณถูกแบนถาวร'),h('div',{class:'mut'},'เหตุผล: ',ban.reason));
const ACK=()=>h('label',{class:'ack'},h('input',{type:'checkbox',checked:st.d.ack?'checked':null,onchange:e=>st.d.ack=e.target.checked}),h('span',{},'ฉันเป็นผู้เขียนนิยายเรื่องนี้เอง หรือได้รับอนุญาตจากเจ้าของลิขสิทธิ์ และไม่ได้คัดลอกมาจากที่อื่น'));
const vis=l=>l.filter(n=>cc(n)>0||canEdit(n)||admin);
const STALE_DAYS=60;
async function rmCover(u){const m=u&&u.match(/\/covers\/(.+)$/);if(m)try{{const q=decodeURIComponent(m[1]);await sb.storage.from('covers').remove([q,q.replace(/\.jpg$/,'_t.jpg')])}}catch(e){}}
const uname=()=>user?(user.user_metadata?.name||user.email.split('@')[0]):'';
const DK=()=>user?'u:'+user.id:DEV;
const app=document.getElementById('app');

function commentBox(list,novelId,chapterId){
 const box=h('div');
 if(!list.length)box.append(h('div',{class:'mut'},'ยังไม่มีคอมเมนต์ มาเป็นคนแรกได้เลย'));
 list.forEach(c=>{const mine=user&&c.user_id===user.id,ed=st.ec===c.id;
  box.append(h('div',{class:'cm'},h('div',{class:'row'},h('b',{},c.nick,c.user_id?h('span',{class:'ok',title:'สมาชิกที่ล็อกอิน'},I('check')):null),
   h('span',{class:'mut'},fmt(c.created_at),mine?h('button',{class:'l',title:'แก้ไข',onclick:()=>{st.ec=c.id;st.d.ecv=c.body;route()}},I('edit')):null,admin||mine?h('button',{class:'l',title:'ลบ',onclick:()=>ask('ลบคอมเมนต์นี้?',()=>run(async()=>{chk(await sb.from('comments').delete().eq('id',c.id));route()}))},I('trash')):null)),
   ed?h('div',{},F('ecv','','textarea'),B('บันทึก','check',()=>{const b=(st.d.ecv||'').trim();if(b)run(async()=>{chk(await sb.from('comments').update({body:b.slice(0,1000)}).eq('id',c.id));st.ec=null;route()})},'p'),B('ยกเลิก',null,()=>{st.ec=null;route()},'l')):h('div',{style:'white-space:pre-wrap'},c.body)))});
 if(user&&ban){box.append(banCard());return box}
 if(!user){box.append(h('div',{class:'card',style:'margin-top:12px'},h('div',{class:'mut'},'เข้าสู่ระบบก่อนจึงจะคอมเมนต์ได้'),h('div',{class:'row',style:'justify-content:flex-start;margin-top:8px'},B('เข้าสู่ระบบ','login',()=>location.hash='#/login','p'),B('สมัครสมาชิก','user',()=>location.hash='#/login/signup'))));return box}
 box.append(h('div',{class:'mut',style:'margin-top:10px'},'คอมเมนต์ในชื่อ ',h('b',{},uname())),F('cm','เขียนคอมเมนต์…','textarea'),
 B('ส่งคอมเมนต์','send',()=>{const b=(st.d.cm||'').trim();if(!b)return al('เขียนข้อความก่อน');run(async()=>{chk(await sb.from('comments').insert({novel_id:novelId,chapter_id:chapterId,nick:uname().slice(0,30),body:b.slice(0,1000)}));st.d.cm='';route()})},'p'));
 return box}
const PAL=[['#235347','#0B2B26'],['#163832','#051F20'],['#2c6a56','#0B2B26'],['#3f7a64','#163832']];
const cover=(n,big)=>{if(n.cover_url)return h('div',{class:'cover img'+(big?' big':''),title:big?'ขยายรูป':null,style:big?'cursor:zoom-in':null,onclick:big?()=>zoomImg(n.cover_url,n.title):null},h('img',{src:big?n.cover_url:n.cover_url.replace(/\.jpg$/,'_t.jpg'),alt:n.title,loading:'lazy',decoding:'async',width:big?104:78,height:big?146:108,onerror:e=>{const i=e.target;if(i.src!==n.cover_url){i.onerror=null;i.src=n.cover_url}}}));let k=0;for(const c of n.title)k=(k*31+c.charCodeAt(0))%97;const[a,b]=PAL[k%4],ch=Array.from(n.title.trim()).find(c=>!'เแโไใ'.includes(c))||'N';
 return h('div',{class:'cover'+(big?' big':''),style:`background:linear-gradient(150deg,${a},${b})`},h('span',{class:'ci'},ch.toUpperCase()),I('book'))};
const badge=n=>{const d=n.status==='completed';return h('span',{class:'badge'+(d?' done':'')},d?I('check'):null,d?'จบแล้ว':'กำลังเขียน')};
const gchips=n=>[n.series_id?h('span',{class:'chip'},'ภาค ',n.part||1):null,...n.genre.split(/,\s*/).map(g=>h('span',{class:'chip'+(g==='ติดเรท'?' adult':'')},g))];
const cc=n=>n.chapters[0]&&n.chapters[0].count!==undefined?n.chapters[0].count:n.chapters.length;
const by=(n,l)=>h(l&&n.author?'a':'div',{class:'by',href:l&&n.author?'#/author/'+n.author:null},I('user'),'ผู้เขียน: ',h('b',{},n.author_name||'ผู้ดูแลเว็บ'));
const stat=(ic,...k)=>h('span',{class:'stat'},I(ic),...k);
const fact=(l,v)=>h('div',{class:'fact'},h('div',{class:'mut'},l),h('b',{},v));
async function home(){
 const ns=vis(chk(await sb.from('novels').select('*,chapters(count)').order('updated_at',{ascending:false})));
 const a=h('div',{},h('p',{class:'mut'},'อ่านและโพสต์นิยายออนไลน์'));
 if(user&&!ban){a.append(B('โพสต์นิยายใหม่','plus',()=>{st.nf=!st.nf;route()},'p'));
  if(st.nf)a.append(h('div',{class:'card'},F('t','ชื่อเรื่อง'),MULTI('g',GENRES),SEL('l',LANGS),F('s','เรื่องย่อ','textarea'),WD(),FILE(),ACK(),B('สร้างนิยาย','check',()=>{flushG('g');const t=(st.d.t||'').trim();if(!t)return al('ใส่ชื่อเรื่อง');if(!st.d.g.length)return al('เลือกประเภทอย่างน้อย 1 อย่าง');if(!st.d.ack)return al('ต้องยอมรับข้อตกลงเรื่องลิขสิทธิ์ก่อน');run(async()=>{const cu=st.file?await uploadCover(st.file):null;const r=chk(await sb.from('novels').insert({title:t,genre:st.d.g.join(', '),lang:st.d.l,synopsis:st.d.s||'',author_name:uname(),cover_url:cu,original_ack:true,post_days:st.d.pd||[],post_time:st.d.ptm||null}).select().single());st={d:{}};location.hash='#/novel/'+r.id})},'p')))}
 else if(!user)a.append(h('p',{class:'mut'},'สมัครสมาชิกหรือเข้าสู่ระบบเพื่อโพสต์นิยายของคุณเอง'));
 a.append(h('h2',{},'นิยายทั้งหมด',' · ',ns.length,' เรื่อง'));
 if(!ns.length)a.append(h('p',{class:'mut'},'ยังไม่มีนิยาย'));
 a.append(h('div',{class:'grid'},...ns.map(card)));
 return a}

async function novelPage(id){
 const R=await Promise.all([sb.from('novels').select('*').eq('id',id).single(),sb.from('chapters').select('id,n,title,created_at,draft,pub_at,publish_at').eq('novel_id',id).order('n'),
  sb.from('ratings').select('chapter_id,stars,chapters!inner(novel_id)').eq('chapters.novel_id',id),sb.from('comments').select('*').eq('novel_id',id).order('created_at'),
  sb.from('novel_stats').select('*').eq('novel_id',id).maybeSingle(),user?sb.from('follows').select('novel_id').eq('novel_id',id):Promise.resolve({data:[]})]);
 const [n,cs,rs,cm]=R.slice(0,4).map(chk),S0=R[4].data||{views_total:0,followers:0},fo=(R[5].data||[]).length>0;
 if(isAdult(n)&&!ls.get('adult18')&&!canEdit(n))return adultGate();
 const L2={'ไทย':'th','ລາວ':'lo','English':'en','中文':'zh','日本語':'ja','한국어':'ko','Español':'es','Français':'fr'},ra=avg(rs);
 seoCtx={t:n.title+(n.author_name?' โดย '+n.author_name:''),d:n.synopsis||('นิยาย'+n.genre+' '+n.title),u:'?novel='+id,img:n.cover_url,noindex:isAdult(n)||n.hidden,
  ld:{'@context':'https://schema.org','@type':'Book',name:n.title,url:SITE+'?novel='+id,genre:n.genre.split(/,\s*/),...(L2[n.lang]?{inLanguage:L2[n.lang]}:{}),...(n.author_name?{author:{'@type':'Person',name:n.author_name}}:{}),...(n.cover_url?{image:n.cover_url}:{}),...(rs.length?{aggregateRating:{'@type':'AggregateRating',ratingValue:+ra.toFixed(2),ratingCount:rs.length,bestRating:5,worstRating:1}}:{})}};
 const sib=n.series_id?chk(await sb.from('novels').select('id,title,part').eq('series_id',n.series_id).order('part')):[];
 if(fo)await sb.from('follows').update({last_seen:new Date().toISOString()}).eq('novel_id',id).eq('user_id',user.id);
 const done=n.status==='completed',pub=cs.filter(c=>!c.draft),drf=cs.filter(c=>c.draft),nextN=Math.max(0,...pub.map(c=>c.n))+1,nextP=Math.max(n.part||1,...sib.map(x=>x.part||1))+1;
 let fo2=fo,fc=S0.followers||0;const fcount=h('span',{},fc),flab=h('span',{},fo2?'กำลังติดตาม':'ติดตาม'),
 paintF=()=>{flab.textContent=tr(fo2?'กำลังติดตาม':'ติดตาม');fcount.textContent=fc;if(user)fb.className=fo2?'':'p'},
 fb=user?h('button',{class:fo2?'':'p',onclick:()=>{const was=fo2;fo2=!was;fc+=was?-1:1;paintF();(was?sb.from('follows').delete().eq('novel_id',id).eq('user_id',user.id):sb.from('follows').insert({novel_id:id})).then(r=>{if(r.error){fo2=was;fc+=was?1:-1;paintF();popup(friendly(r.error),{kind:'err'})}})}},I('bookmark'),flab):B('เข้าสู่ระบบเพื่อติดตาม','bookmark',()=>location.hash='#/login');
 const loc=lang==='lo'?'lo-LA':'th-TH',dkey=d=>d.toLocaleDateString('en-CA'),today=new Date(),dys=[...Array(7)].map((_,i)=>{const d=new Date(today);d.setDate(today.getDate()-6+i);return d}),cnt={};
 pub.forEach(c=>{const k=dkey(new Date(c.pub_at||c.created_at));cnt[k]=(cnt[k]||0)+1});
 const wkD=dys.filter(d=>cnt[dkey(d)]).length,wkC=dys.reduce((t,d)=>t+(cnt[dkey(d)]||0),0),
 wk=h('div',{class:'card'},h('b',{},'ตารางการลง (7 วันล่าสุด)'),h('div',{class:'wk'},dys.map(d=>h('div',{class:cnt[dkey(d)]?'on':''},h('div',{},d.toLocaleDateString(loc,{weekday:'short'})),h('b',{},d.getDate()),cnt[dkey(d)]?h('div',{},'+'+cnt[dkey(d)]):null))),h('div',{class:'mut'},'ลง ',wkD,' วัน',' · ',wkC,' ตอน',' ใน 7 วันที่ผ่านมา'));
 const pdays=n.post_days||[],dc={};pub.forEach(c=>{const t=new Date(c.pub_at||c.created_at);if(Date.now()-t<56*864e5)dc[t.getDay()]=(dc[t.getDay()]||0)+1});
 const usual=Object.entries(dc).filter(([,v])=>v>=2).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([d])=>+d).sort((a,b)=>((a+6)%7)-((b+6)%7));
 const sched=pdays.length?h('div',{class:'card'},h('b',{},'ตารางลงประจำสัปดาห์'),h('div',{class:'wk'},WDORD.map(d=>h('div',{class:pdays.includes(d)?'on':''},wdN(d)))),h('div',{class:'mut'},'สัปดาห์ละ ',pdays.length,' วัน',n.post_time?[' · เวลา ',n.post_time,' น.']:null)):(usual.length&&pub.length>=4?h('div',{class:'mut'},'ช่วงที่ผ่านมามักลงวัน: ',usual.map(d=>wdN(d)).join(' ')):null);
 const mkCh=mode=>{const t=(st.d.ct||'').trim(),b=(st.d.cb||'').trim();if(!t||!b)return al('ใส่ชื่อตอนและเนื้อหา');let pa=null;if(mode==='sch'){if(!st.d.sch)return al('เลือกวันและเวลาก่อน');const d=new Date(st.d.sch);if(d.getTime()<Date.now()+60000)return al('เวลาต้องเป็นอนาคต');pa=d.toISOString()}
  run(async()=>{const now=mode==='now';chk(await sb.from('chapters').insert({novel_id:id,n:now?nextN:null,title:t,body:b,draft:!now,pub_at:now?undefined:null,publish_at:pa}));if(now)chk(await sb.from('novels').update({updated_at:new Date().toISOString()}).eq('id',id));ls.set('dr'+id,'');st={d:{}};route()})};
 const a=h('div',{},B('กลับ','left',()=>location.hash='#/novels'),
  h('div',{class:'hero'},cover(n,1),h('div',{class:'nvb'},h('h1',{style:'margin-top:0'},n.title),by(n,1),h('div',{class:'tags'},badge(n),gchips(n),h('span',{class:'chip'},'ภาษา: ',n.lang)),
   h('div',{class:'stats'},stat('book',pub.length,' ตอน'),stat('eye',S0.views_total,' ครั้ง'),stat('bookmark',fcount,' ผู้ติดตาม'),h('span',{class:'stat'},sv(avg(rs),rs.length),h('span',{class:'mut'},' คะแนนรวมทุกตอน'))))),
  fb,
  h('div',{class:'facts'},fact('เริ่มลง',fmt(n.created_at)),fact('โพสต์ล่าสุด',fmt(n.updated_at)),fact('วันที่จบ',fmt(n.ended_at))),pub.length?wk:null,sched,
  sib.length>1?h('div',{class:'card'},h('b',{},'เรื่องนี้มี ',sib.length,' ภาค'),h('div',{style:'margin-top:8px'},sib.map(x=>h('a',{class:'chip'+(x.id===id?' cur':''),...NL(x.id)},'ภาค ',x.part||1,': ',x.title)))):null,
  n.synopsis?[h('h2',{},'เรื่องย่อ'),h('p',{style:'white-space:pre-wrap'},n.synopsis)]:null);
const isOwner=!!user&&n.author===user.id;
 if(n.hidden&&(admin||canEdit(n)))a.append(h('div',{class:'card ban'},I('alert'),h('b',{},'นิยายนี้ถูกซ่อนจากสาธารณะโดยผู้ดูแล'),n.hidden_reason?h('div',{class:'mut'},'เหตุผล: ',n.hidden_reason):null));
 if(!isOwner)a.append(B('รายงานเนื้อหา','alert',()=>user?reportDialog(id,null):location.hash='#/login','l'));
 if(admin)a.append(h('div',{class:'row',style:'justify-content:flex-start'},n.hidden?B('เลิกซ่อนนิยาย','check',()=>ask('เลิกซ่อนนิยายนี้?',()=>run(async()=>{chk(await sb.from('novels').update({hidden:false,hidden_reason:null}).eq('id',id));route()}))):B('ซ่อนนิยายนี้','alert',()=>hideDialog(n)),n.author&&!isOwner?B('ระงับผู้เขียน','alert',()=>banDialog(n.author,n.author_name||'')):null,!canEdit(n)?B('ลบนิยายนี้','trash',()=>ask('ลบนิยายนี้และทุกตอนถาวร?',()=>run(async()=>{await rmCover(n.cover_url);chk(await sb.from('novels').delete().eq('id',id));location.hash='#/novels'}))):null));
 if(canEdit(n)){a.append(h('div',{class:'row',style:'margin-top:10px'},B('เพิ่มตอนใหม่','plus',()=>{st.cf=!st.cf;if(st.cf){try{const d=JSON.parse(ls.get('dr'+id)||'null');if(d){st.d.ct=st.d.ct||d.ct;st.d.cb=st.d.cb||d.cb}}catch(e){}}route()},'p'),
  B(done?'เปลี่ยนเป็นกำลังเขียน':'ทำเครื่องหมายว่าจบแล้ว','check',()=>run(async()=>{const d=!done;chk(await sb.from('novels').update({status:d?'completed':'ongoing',ended_at:d?new Date().toISOString():null}).eq('id',id));route()})),
  B('แก้ไขข้อมูลเรื่อง','edit',()=>{st.ef=!st.ef;if(st.ef)Object.assign(st.d,{t:n.title,g:n.genre.split(/,\s*/),l:n.lang,s:n.synopsis||'',pt:String(n.part||1),pd:[...(n.post_days||[])],ptm:n.post_time||''});route()}),
  done?B('เพิ่มภาคใหม่','plus',()=>{st.pf=!st.pf;if(st.pf)st.d.pn=n.title+' '+tr('ภาค ')+nextP;route()}):null,
  B('ลบนิยายนี้','trash',()=>ask('ลบนิยายนี้และทุกตอนถาวร?',()=>run(async()=>{await rmCover(n.cover_url);chk(await sb.from('novels').delete().eq('id',id));location.hash='#/novels'})))));
  if(st.cf)a.append(h('div',{class:'card'},h('div',{class:'mut'},'ตอนที่ ',nextN),FD(id,'ct','ชื่อตอน'),FD(id,'cb','เนื้อหา…','textarea'),
   h('div',{class:'mut'},'ตั้งเวลาโพสต์อัตโนมัติ (ไม่บังคับ)'),h('input',{type:'datetime-local',value:st.d.sch||'',oninput:e=>st.d.sch=e.target.value}),
   h('div',{class:'row',style:'justify-content:flex-start'},B('บันทึกฉบับร่าง','edit',()=>mkCh('draft')),B('บันทึกและตั้งเวลา','clock',()=>mkCh('sch')),B('โพสต์ตอนนี้','send',()=>mkCh('now'),'p'))));
  if(st.ef)a.append(h('div',{class:'card'},F('t','ชื่อเรื่อง'),MULTI('g',GENRES),SEL('l',LANGS),F('s','เรื่องย่อ','textarea'),WD(),n.series_id?h('div',{},h('div',{class:'mut'},'ลำดับภาค'),F('pt','1')):null,FILE(),
   B('บันทึก','check',()=>{flushG('g');const t=(st.d.t||'').trim();if(!t||!st.d.g.length)return al('ใส่ชื่อเรื่องและเลือกประเภท');run(async()=>{const u={title:t,genre:st.d.g.join(', '),lang:st.d.l,synopsis:st.d.s||'',post_days:st.d.pd||[],post_time:st.d.ptm||null};
    if(n.series_id)u.part=Math.max(1,parseInt(st.d.pt)||1);if(st.file){u.cover_url=await uploadCover(st.file);await rmCover(n.cover_url)}chk(await sb.from('novels').update(u).eq('id',id));st={d:{}};route()})},'p')));
  if(st.pf)a.append(h('div',{class:'card'},F('pn','ชื่อภาคใหม่'),B('สร้างภาคใหม่','plus',()=>{const nt=(st.d.pn||'').trim();if(!nt)return al('ใส่ชื่อเรื่อง');run(async()=>{const sid=n.series_id||n.id;
    if(!n.series_id)chk(await sb.from('novels').update({series_id:sid,part:1}).eq('id',id));
    const r=chk(await sb.from('novels').insert({title:nt,genre:n.genre,lang:n.lang,synopsis:'',cover_url:n.cover_url,author:n.author||undefined,author_name:n.author_name,series_id:sid,part:nextP,original_ack:true}).select().single());st={d:{}};location.hash='#/novel/'+r.id})},'p')))}
 if(!pub.length&&canEdit(n))a.append(h('div',{class:'card'},I('edit'),'นิยายนี้ยังไม่มีตอน คนอื่นจะยังไม่เห็นในรายการ จนกว่าจะลงตอนแรก'));
 a.append(h('h2',{},'สารบัญ',' · ',pub.length,' ตอน'));if(!pub.length)a.append(h('p',{class:'mut'},'ยังไม่มีตอน'));
 pub.forEach(c=>{const r=rs.filter(x=>x.chapter_id===c.id),k=cm.filter(x=>x.chapter_id===c.id).length;
  a.append(h('a',{class:'chap',...NL(id,c.id)},h('span',{class:'num'},c.n),h('div',{class:'cb'},h('b',{},c.title),h('div',{class:'mut'},fmt(c.pub_at||c.created_at),' · ',k,' คอมเมนต์')),sv(avg(r),r.length)))});
 if(drf.length)a.append(h('h2',{},'ฉบับร่าง',' · ',drf.length),...drf.map(c=>h('a',{class:'chap',...NL(id,c.id)},h('span',{class:'num'},I('edit')),h('div',{class:'cb'},h('b',{},c.title),h('div',{class:'mut'},c.publish_at?[I('clock'),'ตั้งเวลา: ',fmtDT(c.publish_at)]:'ฉบับร่าง')))));
 a.append(h('h2',{},'คอมเมนต์รวมของเรื่อง'),commentBox(cm.filter(x=>!x.chapter_id),id,null));return a}

async function chapterPage(id,cid){
 const [n,cs0,c,rs,cm]=await Promise.all([sb.from('novels').select('id,title,author,genre').eq('id',id).single(),sb.from('chapters').select('id,n,draft').eq('novel_id',id).order('n'),sb.from('chapters').select('*').eq('id',cid).single(),
  sb.from('ratings').select('stars,device').eq('chapter_id',cid),sb.from('comments').select('*').eq('chapter_id',cid).order('created_at')]).then(r=>r.map(chk));
 if(isAdult(n)&&!ls.get('adult18')&&!canEdit(n))return adultGate();
 seoCtx={t:c.title+' · '+n.title,d:c.draft?'':(c.body||'').slice(0,160),u:'?novel='+id+'&ch='+cid,noindex:isAdult(n)||c.draft};
 const cs=cs0.filter(x=>!x.draft),i=cs.findIndex(x=>x.id===cid),my0=rs.find(x=>x.device===DK());
 let my=my0;
 const own=!!user&&n.author===user.id,day=new Date().toISOString().slice(0,10);if(!canEdit(n)&&ls.get('v'+cid)!==day){ls.set('v'+cid,day);sb.from('views').insert({novel_id:id,chapter_id:cid,device:DK(),day}).then(()=>{})}
const sumBox=h('div'),drawSum=()=>sumBox.replaceChildren(sv(avg(rs),rs.length)),
 paintS=v=>{starBtns.forEach((b,k)=>b.classList.toggle('on',k<v));if(v===0){if(my){rs.splice(rs.indexOf(my),1);my=undefined}}else if(my)my.stars=v;else{my={device:DK(),stars:v};rs.push(my)}drawSum()},
 starBtns=[1,2,3,4,5].map(s=>h('button',{class:my&&my.stars>=s?'on':'',title:s+' ★',disabled:!user||own||ban?'disabled':null,onclick:()=>{const prev=my?my.stars:0;paintS(s);sb.from('ratings').upsert({chapter_id:cid,device:DK(),stars:s}).then(r=>{if(r.error){paintS(prev);popup(friendly(r.error),{kind:'err'})}})}},I('star')));
 drawSum();
 const delCh=()=>ask('ลบตอนนี้ถาวร?',()=>run(async()=>{chk(await sb.from('chapters').delete().eq('id',cid));location.hash='#/novel/'+id}));
 const save=()=>{const t=(st.d.et||'').trim(),b=(st.d.eb||'').trim();if(!t||!b)return al('ใส่ชื่อตอนและเนื้อหา');run(async()=>{chk(await sb.from('chapters').update({title:t,body:b}).eq('id',cid));st.ce=false;route()})};
 const pubNow=()=>run(async()=>{const now=new Date().toISOString();chk(await sb.from('chapters').update({draft:false,n:Math.max(0,...cs.map(x=>x.n))+1,pub_at:now,publish_at:null}).eq('id',cid));chk(await sb.from('novels').update({updated_at:now}).eq('id',id));route()});
 const ctl=canEdit(n)?h('div',{},h('div',{class:'row'},c.draft?B('โพสต์ตอนนี้','send',pubNow,'p'):null,B('แก้ไขตอนนี้','edit',()=>{st.ce=!st.ce;if(st.ce)Object.assign(st.d,{et:c.title,eb:c.body});route()}),B('ลบตอนนี้','trash',delCh)),
  st.ce?h('div',{class:'card'},F('et','ชื่อตอน'),F('eb','เนื้อหา…','textarea'),B(c.draft?'บันทึกฉบับร่าง':'บันทึก','check',save,'p')):null):(admin?h('div',{class:'row'},B('ลบตอนนี้','trash',delCh)):null);
 const sch=h('input',{type:'datetime-local',value:c.publish_at?toLocalInput(c.publish_at):''}),
 schedCard=canEdit(n)&&c.draft?h('div',{class:'card'},h('div',{class:'mut'},c.publish_at?['ตั้งเวลาไว้: ',fmtDT(c.publish_at)]:'ยังไม่ได้ตั้งเวลาโพสต์'),sch,h('div',{class:'mut'},'เว็บจะโพสต์ให้อัตโนมัติภายใน 1 นาทีหลังถึงเวลา'),
  h('div',{class:'row',style:'justify-content:flex-start'},B('บันทึกเวลา','check',()=>{if(!sch.value)return al('เลือกวันและเวลาก่อน');const d=new Date(sch.value);if(d.getTime()<Date.now()+60000)return al('เวลาต้องเป็นอนาคต');run(async()=>{chk(await sb.from('chapters').update({publish_at:d.toISOString()}).eq('id',cid));route()})}),c.publish_at?B('ยกเลิกการตั้งเวลา',null,()=>run(async()=>{chk(await sb.from('chapters').update({publish_at:null}).eq('id',cid));route()}),'l'):null)):null;
 if(c.draft)return h('div',{},B(n.title,'left',()=>location.hash='#/novel/'+id),h('h1',{},h('span',{class:'badge'},'ฉบับร่าง'),' ',c.title),h('div',{class:'mut'},'ยังไม่ได้โพสต์ (คนอื่นมองไม่เห็น)'),ctl,schedCard,h('div',{class:'body card'},c.body));
 return h('div',{},B(n.title,'left',()=>location.hash='#/novel/'+id),h('h1',{},'ตอนที่ ',c.n,' ',c.title),h('div',{class:'mut'},'ลงเมื่อ ',fmt(c.pub_at||c.created_at)),ctl,h('div',{class:'body card'},c.body),
  h('div',{class:'row'},sumBox,h('div',{class:'st'},starBtns)),
  (!user?B('เข้าสู่ระบบเพื่อให้ดาว','login',()=>location.hash='#/login','l'):own?h('div',{class:'mut'},'เจ้าของเรื่องให้ดาวตอนของตัวเองไม่ได้'):null),h('div',{class:'row',style:'margin-top:14px'},i>0?B('ตอนก่อนหน้า','left',()=>location.hash=`#/novel/${id}/ch/${cs[i-1].id}`):h('span'),i<cs.length-1?B('ตอนถัดไป','right',()=>location.hash=`#/novel/${id}/ch/${cs[i+1].id}`,'p'):h('span')),
  (user&&own?null:B('รายงานเนื้อหา','alert',()=>user?reportDialog(id,cid):location.hash='#/login','l')),h('h2',{},'คอมเมนต์ตอนนี้'),commentBox(cm,id,cid))}

function forgotView(back){const code=st.fp==='code';
 return h('div',{},back,h('h1',{},'ลืมรหัสผ่าน'),h('div',{class:'card'},
  h('div',{class:'mut'},code?'เราส่งโค้ดไปที่อีเมลของคุณแล้ว ใส่โค้ดและตั้งรหัสผ่านใหม่':'ใส่อีเมลที่สมัครไว้ เราจะส่งโค้ดไปให้'),F('e','อีเมล'),
  code?[h('input',{placeholder:'โค้ดยืนยัน',inputmode:'numeric',autocomplete:'one-time-code',maxlength:'10',value:st.d.code||'',oninput:e=>st.d.code=e.target.value}),h('input',{type:'password',placeholder:'รหัสผ่านใหม่ (อย่างน้อย 6 ตัว)',oninput:e=>st.d.np=e.target.value})]:null,
  h('div',{class:'row',style:'justify-content:flex-start'},
   code?B('เปลี่ยนรหัสผ่าน','check',()=>{const e=(st.d.e||'').trim(),t=(st.d.code||'').replace(/\s/g,''),p=st.d.np||'';if(!e||!t)return al('กรอกอีเมลและโค้ด');if(p.length<6)return al('รหัสผ่านสั้นเกินไป ต้องมีอย่างน้อย 6 ตัวอักษร');run(async()=>{chk(await sb.auth.verifyOtp({email:e,token:t,type:'recovery'}));chk(await sb.auth.updateUser({password:p}));al('เปลี่ยนรหัสผ่านแล้ว','ok');location.hash='#/'})},'p'):null,
   B(code?'ส่งโค้ดอีกครั้ง':'ส่งโค้ด',code?null:'send',()=>{const e=(st.d.e||'').trim();if(!e)return al('กรอกอีเมลก่อน');if(code&&Date.now()-(st.rs||0)<60000)return al('รอสักครู่ก่อนขอโค้ดใหม่ (ทุก 60 วินาที)');run(async()=>{chk(await sb.auth.resetPasswordForEmail(e));st.rs=Date.now();if(!code){st.fp='code';route()}else al('ส่งโค้ดใหม่แล้ว','ok')})},code?'':'p'),
   B('กลับไปเข้าสู่ระบบ',null,()=>{st.fp=null;route()},'l'))))}
function loginPage(s0){const su=st.su===undefined?!!s0:st.su,back=B('กลับ','left',()=>location.hash='#/');
 if(st.fp)return forgotView(back);
 if(st.vf)return h('div',{},back,h('h1',{},'ยืนยันอีเมล'),h('div',{class:'card'},h('div',{class:'mut'},'เราส่งโค้ดไปที่อีเมลของคุณแล้ว กรอกโค้ดที่ได้รับเพื่อสมัครให้เสร็จ'),F('e','อีเมล'),
  h('input',{placeholder:'โค้ดยืนยัน',inputmode:'numeric',autocomplete:'one-time-code',maxlength:'10',value:st.d.code||'',oninput:e=>st.d.code=e.target.value}),
  h('div',{class:'row',style:'justify-content:flex-start'},
   B('ยืนยัน','check',()=>run(async()=>{const e=(st.d.e||'').trim(),t=(st.d.code||'').replace(/\s/g,'');if(!e||!t)return al('กรอกอีเมลและโค้ด');chk(await sb.auth.verifyOtp({email:e,token:t,type:'signup'}));location.hash='#/'}),'p'),
   B('ส่งโค้ดอีกครั้ง',null,()=>{if(Date.now()-(st.rs||0)<60000)return al('รอสักครู่ก่อนขอโค้ดใหม่ (ทุก 60 วินาที)');const e=(st.d.e||'').trim();if(!e)return al('กรอกอีเมลและโค้ด');run(async()=>{chk(await sb.auth.resend({type:'signup',email:e}));st.rs=Date.now();al('ส่งโค้ดใหม่แล้ว','ok')})}),
   B('เปลี่ยนอีเมล',null,()=>{st.vf=false;route()},'l'))));
 return h('div',{},back,h('h1',{},su?'สมัครสมาชิก':'เข้าสู่ระบบ'),h('div',{class:'card'},
  su?F('nm','ชื่อที่ใช้แสดง'):null,F('e','อีเมล'),h('input',{type:'password',placeholder:'รหัสผ่าน (อย่างน้อย 6 ตัว)',oninput:e=>st.d.p=e.target.value}),
  B(su?'ส่งโค้ดยืนยันไปที่อีเมล':'เข้าสู่ระบบ','login',()=>run(async()=>{const e=(st.d.e||'').trim(),p=st.d.p||'';
   if(!e)return al('กรอกอีเมลก่อน');if(su&&p.length<6)return al('รหัสผ่านสั้นเกินไป ต้องมีอย่างน้อย 6 ตัวอักษร');if(!su&&!p)return al('กรอกอีเมลและรหัสผ่าน');
   if(su){const nm=(st.d.nm||'').trim();if(!nm)return al('ใส่ชื่อที่ใช้แสดง');const r=chk(await sb.auth.signUp({email:e,password:p,options:{data:{name:nm.slice(0,30)}}}));
    if(r.user&&r.user.identities&&!r.user.identities.length)return al('อีเมลนี้สมัครไว้แล้ว กรุณาเข้าสู่ระบบ');
    if(!r.session){st.vf=true;st.rs=Date.now();st.d.code='';return route()}}
   else{const r2=await sb.auth.signInWithPassword({email:e,password:p});if(r2.error){if(/not confirmed/i.test(r2.error.message)){await sb.auth.resend({type:'signup',email:e});st.vf=true;st.rs=Date.now();return route()}throw r2.error}}
   location.hash='#/'}),'p'),
  h('div',{style:'margin-top:12px'},B(su?'มีบัญชีแล้ว? เข้าสู่ระบบ':'ยังไม่มีบัญชี? สมัครสมาชิก',null,()=>{st.su=!su;route()},'l'),su?B('มีโค้ดยืนยันแล้ว? กรอกที่นี่',null,()=>{st.vf=true;route()},'l'):B('ลืมรหัสผ่าน?',null,()=>{st.fp='email';route()},'l'))))}
const card=n=>h('a',{class:'nv',...NL(n.id)},cover(n),h('div',{class:'nvb'},h('div',{class:'row'},h('b',{class:'nt'},n.title),badge(n)),by(n),h('div',{class:'tags'},cc(n)===0?h('span',{class:'badge'},'ยังไม่มีตอน (ฉบับร่าง)'):null,gchips(n),h('span',{class:'chip'},n.lang)),h('div',{class:'stats'},stat('book',cc(n),' ตอน'),stat('clock','อัปเดต ',fmt(n.updated_at)),n.post_days&&n.post_days.length?stat('bookmark','ลง ',WDORD.filter(d=>n.post_days.includes(d)).map(d=>wdN(d)).join(' ')):null)));
const zoomImg=(src,alt)=>{const ov=h('div',{class:'ov lb',onclick:()=>ov.remove()},h('img',{src,alt}),h('div',{class:'mut',style:'margin-top:8px'},'แตะเพื่อปิด'));document.body.append(ov)};
function cropDialog(file){return new Promise(async res=>{
 const bm=await createImageBitmap(file),W=270,H=360,s0=Math.max(W/bm.width,H/bm.height);let z=1,ox=(W-bm.width*s0)/2,oy=(H-bm.height*s0)/2,drag=null;
 const cv=h('canvas',{width:W,height:H,style:'touch-action:none;border-radius:8px;cursor:grab'}),ctx=cv.getContext('2d');
 const draw=()=>{const s=s0*z;ox=Math.min(0,Math.max(W-bm.width*s,ox));oy=Math.min(0,Math.max(H-bm.height*s,oy));ctx.clearRect(0,0,W,H);ctx.drawImage(bm,ox,oy,bm.width*s,bm.height*s)};
 cv.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,ox,oy};cv.setPointerCapture(e.pointerId)};
 cv.onpointermove=e=>{if(drag){ox=drag.ox+e.clientX-drag.x;oy=drag.oy+e.clientY-drag.y;draw()}};cv.onpointerup=cv.onpointercancel=()=>drag=null;
 const zr=h('input',{type:'range',min:1,max:3,step:.01,value:1,oninput:e=>{const s=s0*z,cx=(W/2-ox)/s,cy=(H/2-oy)/s;z=+e.target.value;ox=W/2-cx*s0*z;oy=H/2-cy*s0*z;draw()}});
 const close=v=>{ov.remove();res(v)};
 const ov=h('div',{class:'ov'},h('div',{class:'card crop'},h('div',{class:'mut'},'เลื่อนรูปและซูมเพื่อเลือกส่วนที่ต้องการ'),cv,zr,h('div',{class:'row'},B('ยกเลิก',null,()=>close(null)),
  B('ใช้รูปนี้','check',()=>{const o=document.createElement('canvas'),k=600/W,s=s0*z;o.width=600;o.height=800;o.getContext('2d').drawImage(bm,ox*k,oy*k,bm.width*s*k,bm.height*s*k);o.toBlob(b=>close(b),'image/jpeg',.85)},'p'))));
 document.body.append(ov);draw()})}
const WDORD=[1,2,3,4,5,6,0],wdN=(d,f)=>new Date(2024,0,7+d).toLocaleDateString(lang==='lo'?'lo-LA':'th-TH',{weekday:f||'short'});
const WD=()=>{st.d.pd=st.d.pd||[];return h('div',{style:'margin:4px 0 10px'},h('div',{class:'mut'},'วันที่ลงตอนใหม่ประจำสัปดาห์ (ไม่บังคับ)'),h('div',{},WDORD.map(d=>h('button',{type:'button',class:'tg'+(st.d.pd.includes(d)?' on':''),onclick:e=>{const a=st.d.pd;st.d.pd=a.includes(d)?a.filter(y=>y!==d):[...a,d];e.currentTarget.classList.toggle('on',st.d.pd.includes(d))}},wdN(d)))),h('div',{class:'mut'},'เวลาที่ลง (ไม่บังคับ)'),h('input',{type:'time',value:st.d.ptm||'',oninput:e=>st.d.ptm=e.target.value}))};
const isAdult=n=>(n.genre||'').split(/,\s*/).includes('ติดเรท');
const adultGate=()=>{seoCtx={noindex:true};return adultGate0()};
const adultGate0=()=>h('div',{},B('ย้อนกลับ','left',()=>location.hash='#/novels'),h('div',{class:'card ban',style:'text-align:center;margin-top:16px'},I('alert'),h('h2',{style:'margin:.2em 0'},'เนื้อหาสำหรับผู้ใหญ่ (18+)'),h('p',{class:'mut'},'นิยายเรื่องนี้ถูกระบุว่า "ติดเรท" อาจมีเนื้อหาที่ไม่เหมาะกับเด็กและเยาวชน กรุณายืนยันว่าคุณอายุ 18 ปีขึ้นไปก่อนอ่านต่อ'),h('div',{class:'row',style:'justify-content:center'},B('ฉันอายุ 18 ปีขึ้นไป อ่านต่อ','check',()=>{ls.set('adult18','1');route()},'p'),B('ย้อนกลับ',null,()=>location.hash='#/novels'))));
const FD=(id,k,ph,tag)=>h(tag||'input',{placeholder:ph,value:st.d[k]||'',oninput:e=>{st.d[k]=e.target.value;ls.set('dr'+id,JSON.stringify({ct:st.d.ct||'',cb:st.d.cb||''}))}});
const FILE=()=>{const pv=h('img',{class:'cpv',alt:'',style:'display:none'}),mk=()=>{pv.src=URL.createObjectURL(st.file);pv.style.display=''};if(st.file)mk();
 return h('div',{style:'margin-bottom:10px'},h('div',{class:'mut'},'รูปปก (ไม่บังคับ)'),pv,h('input',{type:'file',accept:'image/*',onchange:async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const b=await cropDialog(f);if(b){st.file=b;mk()}}}))};
async function uploadCover(file){const bm=await createImageBitmap(file),mk=(max,q)=>{const k=Math.min(1,max/Math.max(bm.width,bm.height)),c=document.createElement('canvas');c.width=Math.round(bm.width*k);c.height=Math.round(bm.height*k);c.getContext('2d').drawImage(bm,0,0,c.width,c.height);return new Promise(r=>c.toBlob(r,'image/jpeg',q))},
 base=user.id+'/'+Date.now(),opt={contentType:'image/jpeg',cacheControl:'31536000'},bk=sb.storage.from('covers'),r1=await bk.upload(base+'.jpg',await mk(800,.8),opt);if(r1.error)throw r1.error;
 await bk.upload(base+'_t.jpg',await mk(240,.72),opt);return bk.getPublicUrl(base+'.jpg').data.publicUrl}
let nc=0,navFlag=true;
let seoCtx=null;
const SITE=location.origin+location.pathname,DL='Molayna-Novel ພື້ນທີ່ອ່ານແລະໂພສຕ໌ນິຍາຍອອນລາຍ ອ່ານຟຣີ ສະໝັກສະມາຊິກເພື່ອລົງນິຍາຍ ໃຫ້ດາວ ຄອມເມັ້ນ ແລະຕິດຕາມຕອນໃໝ່',DT='อ่านและโพสต์นิยายออนไลน์ อ่านฟรี เขียนได้ ต่อภาคได้';
const setM=(k,v,val)=>{let e=document.querySelector('meta['+k+'="'+v+'"]');if(!e){e=document.createElement('meta');e.setAttribute(k,v);document.head.append(e)}e.setAttribute('content',val)};
function seo(c){c=c||{};const bt=lang==='lo'?'Molayna-Novel | ນິຍາຍອອນລາຍ':'Molayna-Novel | ນິຍາຍອອນລາຍ · นิยายออนไลน์',t=c.t?c.t+' | Molayna-Novel':bt,
 d=(c.d||(lang==='lo'?DL:DL+' | '+DT)).replace(/\s+/g,' ').trim().slice(0,200),q=c.u||'',wl=(x,l)=>l==='lo'?(x?x+'&lang=lo':'?lang=lo'):x,u=SITE+wl(q,lang);
 document.title=t;setM('name','description',d);setM('property','og:title',t);setM('property','og:description',d);setM('property','og:url',u);setM('property','og:site_name','Molayna-Novel');
 setM('property','og:image',c.img||SITE+'og-image.png');setM('property','og:locale',lang==='lo'?'lo_LA':'th_TH');
 let l=document.querySelector('link[rel=canonical]');if(!l){l=document.createElement('link');l.rel='canonical';document.head.append(l)}l.href=u;
 document.querySelectorAll('link[rel=alternate][hreflang]').forEach(e=>e.remove());
 [['th',SITE+q],['lo',SITE+wl(q,'lo')],['x-default',SITE+q]].forEach(([hl,hf])=>{const e=document.createElement('link');e.rel='alternate';e.hreflang=hl;e.href=hf;document.head.append(e)});
 setM('name','robots',c.noindex?'noindex,nofollow':'index,follow');
 let j=document.getElementById('ldj');if(j)j.remove();if(c.ld){j=document.createElement('script');j.type='application/ld+json';j.id='ldj';j.textContent=JSON.stringify(c.ld);document.head.append(j)}}
const PL=k=>({href:'?p='+k,onclick:e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.button)return;e.preventDefault();location.hash='#/'+k}});
const LOGO=s=>h('img',{src:'logo-mint.png',alt:'',width:s,height:s,class:'logo'});
const NL=(id,cid)=>({href:'?novel='+id+(cid?'&ch='+cid:''),onclick:e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.button)return;e.preventDefault();location.hash='#/novel/'+id+(cid?'/ch/'+cid:'')}});
async function makeSitemap(){const R=await Promise.all([sb.from('novels').select('id,genre,hidden,updated_at'),sb.from('chapters').select('id,novel_id,pub_at,created_at').eq('draft',false)]),
 N=chk(R[0]).filter(n=>!n.hidden&&!isAdult(n)),ok=new Set(N.map(n=>n.id)),C=chk(R[1]).filter(c=>ok.has(c.novel_id)),base=location.origin+location.pathname,d=t=>new Date(t).toISOString().slice(0,10),e=s=>s.replace(/&/g,'&amp;'),
 last=N.reduce((m,n)=>n.updated_at>m?n.updated_at:m,''),
 mk=(q,t)=>{const th=base+q,lo=base+(q?q+'&lang=lo':'?lang=lo'),lm=t?'<lastmod>'+d(t)+'</lastmod>':'',alt='<xhtml:link rel="alternate" hreflang="th" href="'+e(th)+'"/><xhtml:link rel="alternate" hreflang="lo" href="'+e(lo)+'"/><xhtml:link rel="alternate" hreflang="x-default" href="'+e(th)+'"/>';
  return '<url><loc>'+e(th)+'</loc>'+lm+alt+'</url>\n<url><loc>'+e(lo)+'</loc>'+lm+alt+'</url>'},
 xml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'+[mk('',last||null),mk('?p=novels',last||null),mk('?p=rank',null),...N.map(n=>mk('?novel='+n.id,n.updated_at)),...C.map(c=>mk('?novel='+c.novel_id+'&ch='+c.id,c.pub_at||c.created_at))].join('\n')+'\n</urlset>';
 const a=h('a',{href:URL.createObjectURL(new Blob([xml],{type:'application/xml'})),download:'sitemap.xml'});document.body.append(a);a.click();a.remove();
 popup(h('span',{},'สร้างไฟล์แล้ว · ',N.length,' เรื่อง',' · ',C.length,' ตอน'),{kind:'ok'})}
async function refreshNotif(){nc=0;if(!user)return;const f=chk(await sb.from('follows').select('novel_id,last_seen'));if(!f.length)return;
 const c=chk(await sb.from('chapters').select('novel_id,pub_at').in('novel_id',f.map(x=>x.novel_id))),m=Object.fromEntries(f.map(x=>[x.novel_id,x.last_seen]));nc=c.filter(x=>x.pub_at>m[x.novel_id]).length}
async function rankPage(){
 const [ns,ss]=await Promise.all([sb.from('novels').select('*,chapters(count)'),sb.from('novel_stats').select('*')]).then(r=>r.map(chk)),M=Object.fromEntries(ss.map(x=>[x.novel_id,x])),T=st.rk||'week';
 const key={week:x=>x.views_week,views:x=>x.views_total,rating:x=>Number(x.rating_avg),follow:x=>x.followers}[T];
 const lst=vis(ns).map(n=>({n,s:M[n.id]||{views_week:0,views_total:0,rating_avg:0,rating_count:0,followers:0}})).filter(x=>T!=='rating'||x.s.rating_count>0).sort((p,q)=>key(q.s)-key(p.s)||q.s.views_total-p.s.views_total).slice(0,20);
 const a=h('div',{},h('h2',{},I('trophy'),'จัดอันดับ'),h('div',{},[['week','ยอดฮิตประจำสัปดาห์'],['views','คนอ่านมากสุด'],['rating','คะแนนสูงสุด'],['follow','ผู้ติดตามมากสุด']].map(([k,t])=>h('button',{class:'tg'+(T===k?' on':''),onclick:()=>{st.rk=k;route()}},t))));
 if(!lst.length)a.append(h('p',{class:'mut'},'ยังไม่มีข้อมูลอันดับ'));
 const g=h('div',{class:'grid'});a.append(g);lst.forEach(({n,s},i)=>g.append(h('a',{class:'nv',...NL(n.id)},h('div',{class:'rk'+(i<3?' top':'')},i+1),cover(n),h('div',{class:'nvb'},h('b',{class:'nt'},n.title),by(n),h('div',{class:'tags'},gchips(n)),
  h('div',{class:'stats'},T==='rating'?h('span',{class:'stat'},sv(Number(s.rating_avg),s.rating_count)):T==='follow'?stat('bookmark',s.followers,' ผู้ติดตาม'):stat('eye',T==='week'?s.views_week:s.views_total,' ครั้ง'),stat('book',cc(n),' ตอน'))))));
 return a}
async function searchPage(){
 const ns=vis(chk(await sb.from('novels').select('*,chapters(count)').order('updated_at',{ascending:false}))),out=h('div');
 const draw=()=>{const q=(st.d.q||'').trim().toLowerCase();out.replaceChildren();if(!q)return;
  const nv=ns.filter(n=>[n.title,n.author_name,n.genre].some(x=>(x||'').toLowerCase().includes(q))),au=[...new Map(ns.filter(n=>n.author&&(n.author_name||'').toLowerCase().includes(q)).map(n=>[n.author,n.author_name])).entries()];
  if(!nv.length&&!au.length)out.append(h('p',{class:'mut'},'ไม่พบผลลัพธ์'));
  if(au.length)out.append(h('h2',{},'ผู้เขียน'),...au.map(([i,nm])=>h('a',{class:'chip',href:'#/author/'+i},I('user'),nm)));
  if(nv.length)out.append(h('h2',{},'นิยาย',' · ',nv.length),h('div',{class:'grid'},...nv.map(card)))};
 draw();return h('div',{},h('h2',{},I('search'),'ค้นหา'),h('input',{placeholder:'ค้นหานิยายหรือผู้เขียน…',value:st.d.q||'',oninput:e=>{st.d.q=e.target.value;draw()}}),out)}
async function authorPage(id){const ns=vis(chk(await sb.from('novels').select('*,chapters(count)').eq('author',id).order('updated_at',{ascending:false}))),nm=(ns.find(n=>n.author_name)||{}).author_name;
 return h('div',{},B('กลับ','left',()=>history.back()),h('h1',{},I('user'),nm||'ผู้เขียน'),h('h2',{},'นิยายของผู้เขียน',' · ',ns.length,' เรื่อง'),h('div',{class:'grid'},...ns.map(card)))}
async function followsPage(){
 if(!user)return h('div',{},h('h2',{},I('bell'),'ที่ติดตาม'),h('p',{class:'mut'},'เข้าสู่ระบบเพื่อดูเรื่องที่ติดตาม'),B('เข้าสู่ระบบ','login',()=>location.hash='#/login','p'));
 const f=chk(await sb.from('follows').select('novel_id,last_seen')),ids=f.map(x=>x.novel_id),m=Object.fromEntries(f.map(x=>[x.novel_id,x.last_seen]));
 const ns=ids.length?chk(await sb.from('novels').select('*,chapters(pub_at)').in('id',ids).order('updated_at',{ascending:false})):[],a=h('div',{},h('h2',{},I('bell'),'ที่ติดตาม'));
 if(!ns.length)a.append(h('p',{class:'mut'},'ยังไม่ได้ติดตามเรื่องไหน กดติดตามที่หน้านิยายเพื่อรับแจ้งเตือนตอนใหม่'));
 const g=h('div',{class:'grid'});a.append(g);ns.forEach(n=>{const k=n.chapters.filter(c=>c.pub_at>m[n.id]).length;g.append(h('div',{},card(n),k?h('span',{class:'badge done'},I('bell'),'ตอนใหม่ ',k,' ตอน'):null))});return a}
async function landing(){
 const R=await Promise.all([sb.from('novels').select('*,chapters(count)').order('updated_at',{ascending:false}),sb.from('novel_stats').select('*')]);
 const N=vis(chk(R[0])),M=Object.fromEntries((R[1].data||[]).map(x=>[x.novel_id,x])),chap=N.reduce((t,n)=>t+cc(n),0),au=new Set(N.map(n=>n.author||n.author_name).filter(Boolean)).size;
 const hot=[...N].sort((p,q)=>((M[q.id]||{}).views_week||0)-((M[p.id]||{}).views_week||0)).slice(0,3);
 const feat=[['book','อ่านฟรี','อ่านได้เลยไม่ต้องล็อกอิน สมัครสมาชิกเพื่อให้ดาวและคอมเมนต์'],['edit','เขียนและลงนิยายของคุณ','สมัครสมาชิกแล้วลงนิยายเป็นตอน ใส่ปก แก้ไขได้ตลอด และต่อภาคใหม่ได้'],['bookmark','ติดตามตอนใหม่','กดติดตามเรื่องโปรด แล้วดูตอนใหม่ได้ที่เมนู'],['trophy','จัดอันดับ','ดูเรื่องยอดฮิตประจำสัปดาห์ เรื่องที่คนอ่านมากสุด และคะแนนสูงสุด']];
 const a=h('div',{},h('div',{class:'lp'},h('img',{class:'herologo',src:'logo-mint.png',width:112,height:112,alt:'Molayna-Novel'}),h('div',{class:'mut'},'อ่านและโพสต์นิยายออนไลน์'),h('h1',{class:'lph'},'Molayna-Novel'),h('p',{},'พื้นที่สำหรับคนรักการอ่านและการเขียนนิยาย อ่านฟรี เขียนได้ ต่อภาคได้'),lang==='th'?h('p',{class:'mut',lang:'lo'},'ພື້ນທີ່ສຳລັບຄົນຮັກການອ່ານແລະການຂຽນນິຍາຍ ອ່ານຟຣີ ຂຽນໄດ້ ຕໍ່ພາກໄດ້'):null,
  h('div',{class:'row',style:'justify-content:center'},B('เริ่มอ่านเลย','book',()=>location.hash='#/novels','p'),user?B('โพสต์นิยายของฉัน','edit',()=>location.hash='#/novels'):B('สมัครสมาชิก','user',()=>location.hash='#/login/signup'))),
  h('div',{class:'facts'},fact('นิยาย',N.length),fact('ตอน',chap),fact('ผู้เขียน',au)),h('h2',{},'ทำอะไรได้บ้าง'));
 const fg=h('div',{class:'grid'});a.append(fg);feat.forEach(([ic,t,dd])=>fg.append(h('div',{class:'card feat'},I(ic),h('div',{},h('b',{},t),h('div',{class:'mut'},dd)))));
 if(hot.length)a.append(h('h2',{},'ยอดฮิตประจำสัปดาห์'),h('div',{class:'grid'},...hot.map(card)));
 if(N.length)a.append(h('h2',{},'อัปเดตล่าสุด'),h('div',{class:'grid'},...N.slice(0,6).map(card)),B('ดูนิยายทั้งหมด','book',()=>location.hash='#/novels'));
 a.append(h('div',{class:'lp',style:'margin-top:28px'},h('h2',{style:'margin-top:0'},'อยากเขียนนิยายของคุณเอง?'),B(user?'โพสต์นิยายของฉัน':'สมัครสมาชิก','edit',()=>location.hash=user?'#/novels':'#/login/signup','p')));
 return a}
function banDialog(uid,name){const rs=h('textarea',{placeholder:'เหตุผล (ผู้ใช้จะเห็นข้อความนี้)'}),du=h('select',{},[['','ถาวร'],['1'],['3'],['7'],['30']].map(([v,t])=>h('option',{value:v},v?[v,' วัน']:t))),hide=h('input',{type:'checkbox',style:'width:auto;margin:0 6px 0 0'});
 popup(h('div',{style:'text-align:left'},h('b',{},'ระงับ/แบนบัญชี: ',name),h('div',{class:'mut',style:'margin-top:8px'},'เหตุผล'),rs,h('div',{class:'mut'},'ระยะเวลา'),du,h('label',{class:'mut',style:'display:flex;align-items:center'},hide,' ซ่อนนิยายทั้งหมดของผู้ใช้นี้ด้วย')),
  {kind:'warn',ok:'ยืนยัน',cancel:'ยกเลิก',onOk:()=>{const r=rs.value.trim();if(!r){rs.focus();return false}const d=du.value,until=d?new Date(Date.now()+d*864e5).toISOString():null;run(async()=>{chk(await sb.from('bans').upsert({user_id:uid,kind:d?'suspend':'ban',reason:r,until}));if(hide.checked)chk(await sb.from('novels').update({hidden:true,hidden_reason:r}).eq('author',uid));route()})}})}
function hideDialog(n){const rs=h('textarea',{placeholder:'เหตุผล (ผู้เขียนจะเห็นข้อความนี้)'});
 popup(h('div',{style:'text-align:left'},h('b',{},'ซ่อนนิยายนี้จากสาธารณะ'),h('div',{class:'mut'},n.title),rs),{kind:'warn',ok:'ยืนยัน',cancel:'ยกเลิก',onOk:()=>{const r=rs.value.trim();if(!r){rs.focus();return false}run(async()=>{chk(await sb.from('novels').update({hidden:true,hidden_reason:r}).eq('id',n.id));route()})}})}
function reportDialog(nid,cid){const rs=h('textarea',{placeholder:'อธิบายสั้นๆ เช่น คัดลอกมาจากเรื่อง… / ลิงก์ต้นฉบับ'});
 popup(h('div',{style:'text-align:left'},h('b',{},'รายงานเนื้อหา'),h('div',{class:'mut'},'บอกเหตุผลที่คิดว่าละเมิดลิขสิทธิ์หรือไม่เหมาะสม ผู้ดูแลจะตรวจสอบ'),rs),{kind:'warn',ok:'ส่งรายงาน',cancel:'ยกเลิก',onOk:()=>{const r=rs.value.trim();if(r.length<3){rs.focus();return false}run(async()=>{chk(await sb.from('reports').insert({novel_id:nid,chapter_id:cid,reason:r.slice(0,1000)}));al('ส่งรายงานแล้ว ขอบคุณที่ช่วยดูแลเว็บ','ok')})}})}
async function adminPage(){
 if(!admin)return h('p',{class:'mut'},'เฉพาะผู้ดูแลเว็บ');
 const R=await Promise.all([sb.from('novels').select('id,title,author,author_name,cover_url,created_at,hidden,hidden_reason,chapters(count)').order('created_at'),
  sb.from('reports').select('*,novels(id,title,author,author_name,hidden),chapters(id,n,title)').eq('status','open').order('created_at'),
  sb.from('profiles').select('*').order('created_at',{ascending:false}).limit(300),sb.from('bans').select('*'),sb.from('novel_stats').select('novel_id,chapter_total')]);
 const ns=chk(R[0]),reps=R[1].data||[],pf=R[2].data||[],bans=Object.fromEntries((R[3].data||[]).map(b=>[b.user_id,b])),pn=id=>(pf.find(p=>p.id===id)||{}).name||'-',
  tot=Object.fromEntries((R[4].data||[]).map(x=>[x.novel_id,x.chapter_total])),empty=ns.filter(n=>!n.hidden&&(tot[n.id]===undefined?cc(n):tot[n.id])===0),days=n=>Math.floor((Date.now()-new Date(n.created_at))/864e5),old=empty.filter(n=>days(n)>=STALE_DAYS),hid=ns.filter(n=>n.hidden),on=b=>b&&(!b.until||new Date(b.until)>Date.now());
 const rm=async l=>{for(const n of l){await rmCover(n.cover_url);chk(await sb.from('novels').delete().eq('id',n.id))}};
 const a=h('div',{},h('h2',{},I('edit'),'จัดการเว็บ'),h('div',{class:'card'},h('b',{},'ให้ค้นหาเจอใน Google'),h('div',{class:'mut',style:'margin:4px 0 8px'},'สร้างไฟล์ sitemap.xml แล้วอัปโหลดไว้ข้าง index.html ใน GitHub จากนั้นส่งใน Google Search Console'),B('สร้างไฟล์ sitemap.xml','send',()=>run(makeSitemap),'p')),h('h2',{},'รายงานที่รอตรวจ',' · ',reps.length));
 if(!reps.length)a.append(h('p',{class:'mut'},'ไม่มีรายงานที่รอตรวจ'));
 reps.forEach(r=>{const nv=r.novels;a.append(h('div',{class:'card'},h('div',{class:'row'},h('a',{href:'#/novel/'+r.novel_id+(r.chapter_id?'/ch/'+r.chapter_id:'')},h('b',{},nv?nv.title:'—',r.chapters&&r.chapters.n?[' · ','ตอนที่ ',r.chapters.n]:null)),h('span',{class:'mut'},fmt(r.created_at))),
  h('div',{style:'white-space:pre-wrap;margin:6px 0'},r.reason),h('div',{class:'mut'},'ผู้รายงาน: ',pn(r.reporter)),
  h('div',{class:'row',style:'justify-content:flex-start;margin-top:8px'},nv&&!nv.hidden?B('ซ่อนนิยาย','alert',()=>hideDialog(nv)):null,nv&&nv.author?B('ระงับผู้เขียน','alert',()=>banDialog(nv.author,nv.author_name||'')):null,
   B('ปิดรายงาน','check',()=>run(async()=>{chk(await sb.from('reports').update({status:'closed'}).eq('id',r.id));route()}),'p'))))});
 a.append(h('h2',{},'ผู้ใช้',' · ',pf.length));
 const box=h('div'),draw=()=>{const q=(st.d.uq||'').trim().toLowerCase();box.replaceChildren(...pf.filter(p=>!q||((p.name||'')+' '+(p.email||'')).toLowerCase().includes(q)).slice(0,50).map(p=>{const b=bans[p.id],ac=on(b);
  return h('div',{class:'cm'},h('div',{class:'row'},h('div',{},h('b',{},p.name||'-'),h('div',{class:'mut'},p.email||'')),p.id===user.id?null:ac?B('ปลดแบน','check',()=>ask('ปลดแบนผู้ใช้นี้?',()=>run(async()=>{chk(await sb.from('bans').delete().eq('user_id',p.id));route()}))):B('ระงับ/แบน','alert',()=>banDialog(p.id,p.name||p.email))),
   ac?h('div',{class:'mut'},b.until?['ระงับถึง ',fmt(b.until)]:'แบนถาวร',' · เหตุผล: ',b.reason):null)}))};
 a.append(h('input',{placeholder:'ค้นหาชื่อหรืออีเมลผู้ใช้…',value:st.d.uq||'',oninput:e=>{st.d.uq=e.target.value;draw()}}),box);draw();
 if(hid.length){a.append(h('h2',{},'นิยายที่ถูกซ่อน',' · ',hid.length));hid.forEach(n=>a.append(h('div',{class:'cm row'},h('div',{},h('b',{},n.title),h('div',{class:'mut'},'เหตุผล: ',n.hidden_reason||'-')),B('เลิกซ่อนนิยาย','check',()=>ask('เลิกซ่อนนิยายนี้?',()=>run(async()=>{chk(await sb.from('novels').update({hidden:false,hidden_reason:null}).eq('id',n.id));route()}))))))}
 a.append(h('h2',{},'นิยายที่ยังไม่มีตอน',' · ',empty.length));
 if(old.length)a.append(B(['ลบที่เก่ากว่า ',STALE_DAYS,' วัน',' · ',old.length,' เรื่อง'],'trash',()=>ask('ลบนิยายว่างทั้งหมดที่เก่ากว่ากำหนด?',()=>run(async()=>{await rm(old);route()})),'p'));
 if(!empty.length)a.append(h('p',{class:'mut'},'ไม่มีนิยายค้างที่ไม่มีตอน'));
 empty.forEach(n=>a.append(h('div',{class:'cm row'},h('div',{},h('b',{},n.title),h('div',{class:'mut'},'ผู้เขียน: ',n.author_name||'ผู้ดูแลเว็บ',' · ',days(n),' วัน')),B('ลบ','trash',()=>ask('ลบนิยายนี้และทุกตอนถาวร?',()=>run(async()=>{await rm([n]);route()}))))));
 return a}
const foot=()=>h('footer',{class:'foot'},h('div',{class:'brand'},LOGO(24),'Molayna-Novel'),h('div',{class:'mut'},'พบปัญหาการใช้งานหรือเนื้อหาละเมิดลิขสิทธิ์? ติดต่อ'),h('a',{class:'mail',href:'mailto:nakhone67@gmail.com'},I('mail'),'nakhone67@gmail.com'),h('div',{class:'row',style:'justify-content:center;gap:18px;margin:10px 0'},h('a',{...PL('novels')},'นิยายทั้งหมด'),h('a',{...PL('rank')},'จัดอันดับ'),h('a',{href:'?lang=th',onclick:e=>{e.preventDefault();setLang('th')}},'ไทย'),h('a',{href:'?lang=lo',onclick:e=>{e.preventDefault();setLang('lo')}},'ລາວ')),h('div',{class:'mut'},'© '+new Date().getFullYear()+' Molayna-Novel'));
async function route(){
 const y=scrollY,[,a,id,b,cid]=location.hash.split('/');let v;
 try{v=a==='login'?loginPage(id==='signup'):a==='novels'?await home():a==='rank'?await rankPage():a==='search'?await searchPage():a==='follows'?await followsPage():a==='admin'?await adminPage():a==='author'?await authorPage(id):a==='novel'&&b==='ch'?await chapterPage(id,cid):a==='novel'?await novelPage(id):await landing()}
 catch(e){v=h('p',{class:'mut'},'โหลดข้อมูลไม่สำเร็จ: ',e.message||e)}
 {const ctx=seoCtx||(['login','admin','follows','search'].includes(a)?{noindex:true}:{t:a==='novels'?'นิยายทั้งหมด':a==='rank'?'จัดอันดับนิยาย':null,u:a==='novels'||a==='rank'?'?p='+a:''});seoCtx=null;seo(ctx)}
 try{await refreshNotif()}catch(e){nc=0}
 const cur=['rank','search','follows','admin'].includes(a)?a:a==='novels'||a==='novel'||a==='author'?'novels':a==='login'?null:'',dot=nc?h('span',{class:'dot'},nc):null;
 const close=e=>e.currentTarget.closest('.menu').classList.remove('open');
 const menu=h('div',{class:'menu'},[['','home','หน้าแรก'],['novels','book','นิยายทั้งหมด'],['rank','trophy','จัดอันดับ'],['search','search','ค้นหา'],['follows','bell','ที่ติดตาม'],...(admin?[['admin','edit','จัดการเว็บ']]:[])].map(([k,ic,t])=>h('a',{...(k==='novels'||k==='rank'?{href:'?p='+k,onclick:e=>{close(e);if(!(e.ctrlKey||e.metaKey||e.shiftKey||e.button)){e.preventDefault();location.hash='#/'+k}}}:{href:'#/'+k,onclick:close}),class:k===cur?'on':''},I(ic),t,k==='follows'?dot:null)),h('hr'),
  user?[h('div',{class:'mut mi'},I('user'),uname()),B('ออกจากระบบ','out',()=>sb.auth.signOut())]:[h('a',{href:'#/login',onclick:close},I('login'),'เข้าสู่ระบบ'),h('a',{href:'#/login/signup',onclick:close},I('user'),'สมัครสมาชิก')],h('hr'),
  B(lang==='lo'?'ไทย':'ລາວ','globe',()=>setLang(lang==='lo'?'th':'lo')));
 const head=h('div',{class:'top'},h('a',{href:'#/'},h('b',{class:'brand'},LOGO(30),'Molayna-Novel')),h('div',{class:'row',style:'gap:2px'},user?h('button',{class:'l',title:'ที่ติดตาม','aria-label':'ที่ติดตาม',onclick:()=>location.hash='#/follows'},I('bell'),dot):null,h('button',{class:'l',title:'เมนู','aria-label':'menu',onclick:()=>menu.classList.toggle('open')},I('menu'))),menu);
 app.dataset.p=a||'';app.classList.toggle('enter',navFlag);navFlag=false;app.replaceChildren(head,...(ban?[banCard()]:[]),v,foot());scrollTo(0,y)}
const LEAF='<svg viewBox="0 0 24 24"><path d="M12 22C5 20 3 12 4 4c8 0 15 3 17 10-1 5-4 8-9 8z" opacity=".9"/><path d="M5 21c3-6 6-9 11-12" fill="none" stroke="#051F20" stroke-width="1.1" opacity=".5"/></svg>';
function leafWave(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const cols=['#8EB69B','#DAF1DE','#3f7a64','#8EB69B'],n=9+Math.floor(Math.random()*4),H=innerHeight+80;
 for(let i=0;i<n;i++){const z=18+Math.random()*14,sw=40+Math.random()*60,e=document.createElement('div');e.className='leaf';e.innerHTML=LEAF;
  e.style.cssText=`left:${Math.random()*innerWidth}px;width:${z}px;height:${z}px;color:${cols[i%4]}`;document.body.append(e);
  e.animate([{transform:'translate(0,-50px) rotate(0deg)',opacity:0},{transform:`translate(${sw}px,${H*.25}px) rotate(80deg)`,opacity:.8,offset:.1},{transform:`translate(${-sw}px,${H*.5}px) rotate(170deg)`,opacity:.8,offset:.4},{transform:`translate(${sw*.8}px,${H*.78}px) rotate(260deg)`,opacity:.7,offset:.75},{transform:`translate(${-sw*.5}px,${H}px) rotate(340deg)`,opacity:0}],
  {duration:16000+Math.random()*8000,delay:Math.random()*40000,easing:'ease-in-out',fill:'both'}).onfinish=()=>e.remove()}}
setTimeout(leafWave,6000);setInterval(leafWave,600000);
(()=>{const q=new URLSearchParams(location.search),nv=q.get('novel'),ch=q.get('ch'),pg=q.get('p');if(!location.hash){const x=nv?'#/novel/'+nv+(ch?'/ch/'+ch:''):(pg==='novels'||pg==='rank')?'#/'+pg:'';if(x)history.replaceState(null,'',location.pathname+location.search+x)}})();
addEventListener('hashchange',()=>{navFlag=true;st={d:{}};route();scrollTo(0,0)});
if(SUPABASE_URL.includes('YOUR-PROJECT'))app.append(h('h1',{},'ยังไม่ได้ตั้งค่า'),h('p',{},'เปิดไฟล์ index.html แล้วใส่ SUPABASE_URL และ SUPABASE_KEY ตาม README'));
else{sb=supabase.createClient(SUPABASE_URL,SUPABASE_KEY);const setU=async s=>{user=s?s.user:null;admin=false;ban=null;if(user){try{admin=(await sb.rpc('is_admin')).data===true}catch(e){}try{const b=(await sb.from('bans').select('*').eq('user_id',user.id).maybeSingle()).data;if(b&&(!b.until||new Date(b.until)>Date.now()))ban=b}catch(e){}}route()};
 sb.auth.onAuthStateChange((_,s)=>{setTimeout(()=>setU(s),0)});sb.auth.getSession().then(({data})=>setU(data.session))}
