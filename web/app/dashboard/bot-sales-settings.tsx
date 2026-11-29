'use client';

type Settings={pdfPrice:number;physicalPrice:number;paymentDetails:string;deliveryInfo:string;support:string;pdfFileId:string};
type Tab='pdf'|'physical'|'payment';

export default function BotSalesSettings({tab,settings,busy,onChange,onSave}:{
 tab:Tab;
 settings:Settings;
 busy:boolean;
 onChange:(settings:Settings)=>void;
 onSave:(keys:(keyof Settings)[],success:string)=>void;
}){
 return <section className="panel settings bot-sales-settings">
  {tab==='pdf'&&<>
   <h2>PDF kundalik</h2>
   <p className="hint">Narx 0 bo‘lsa PDF savdosi yopiq. Savdo uchun PDF fayli botga yuklangan bo‘lishi kerak.</p>
   <label>PDF kundalik narxi (so‘m)<input type="number" min="0" max="1000000000" value={settings.pdfPrice} onChange={e=>onChange({...settings,pdfPrice:Number(e.target.value)})}/></label>
   <p className="muted">PDF fayli: <strong>{settings.pdfFileId?'Yuklangan':'Yuklanmagan'}</strong>{settings.pdfFileId&&<> · <a href="/api/admin/telegram/settings/pdf" target="_blank" rel="noopener noreferrer">Joriy PDFni ko‘rish ↗</a></>}</p>
   <button className="save-button" disabled={busy} onClick={()=>onSave(['pdfPrice'],'PDF kundalik narxi saqlandi.')}>PDF narxini saqlash</button>
   <div className="note bot-help"><strong>PDF faylini yuklash</strong><p>Telegram admin hisobidan botga /pdf yuboring va kundalik PDF faylini document sifatida jo‘nating. To‘lov cheki tasdiqlangach, bot PDFni xaridorga avtomatik yuboradi.</p></div>
  </>}
  {tab==='physical'&&<>
   <h2>Bosma kundalik</h2>
   <p className="hint">Narx 0 bo‘lsa bosma kundalik savdosi yopiq. Yetkazish tartibi mijozga buyurtma vaqtida ko‘rsatiladi.</p>
   <label>Bosma kundalik narxi (so‘m)<input type="number" min="0" max="1000000000" value={settings.physicalPrice} onChange={e=>onChange({...settings,physicalPrice:Number(e.target.value)})}/></label>
   <label>Yetkazish narxi va tartibi<textarea rows={4} maxLength={1500} value={settings.deliveryInfo} onChange={e=>onChange({...settings,deliveryInfo:e.target.value})}/></label>
   <button className="save-button" disabled={busy} onClick={()=>onSave(['physicalPrice','deliveryInfo'],'Bosma kundalik sozlamalari saqlandi.')}>Bosma kundalikni saqlash</button>
   <p className="hint">To‘lov tasdiqlangach, kundalikni amalda jo‘nating. Buyurtmalar bo‘limida kuzatuv ma’lumotini kiritib “Jo‘natildi”ni bosing.</p>
  </>}
  {tab==='payment'&&<>
   <h2>To‘lov va yordam</h2>
   <p className="hint">Bu ma’lumotlar PDF va bosma kundalik buyurtmalariga birdek qo‘llanadi.</p>
   <label>To‘lov kartasi / rekvizitlar va ko‘rsatma<textarea rows={4} maxLength={1500} value={settings.paymentDetails} onChange={e=>onChange({...settings,paymentDetails:e.target.value})}/></label>
   <label>Yordam: telefon, Telegram yoki matn<textarea rows={4} maxLength={1500} value={settings.support} onChange={e=>onChange({...settings,support:e.target.value})}/></label>
   <button className="save-button" disabled={busy} onClick={()=>onSave(['paymentDetails','support'],'To‘lov va yordam ma’lumotlari saqlandi.')}>To‘lov va yordamni saqlash</button>
   <div className="note bot-help"><strong>Telegram admin</strong><p>Botga /id yuboring. Chiqqan IDni Adminlar bo‘limiga kiriting. Mavjud Telegram admin botda /admin_add ID buyrug‘i bilan ham admin qo‘sha oladi.</p></div>
  </>}
 </section>;
}
