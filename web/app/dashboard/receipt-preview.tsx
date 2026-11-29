'use client';

import {useEffect, useRef, useState} from 'react';

type Preview = {url: string; mime: string};

export default function ReceiptPreview({orderId, onClose}: {orderId: string; onClose: () => void}) {
  const [preview, setPreview] = useState<Preview | null>(null);
  const [error, setError] = useState('');
  const closeButton = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const receiptUrl = `/api/admin/telegram/orders/${encodeURIComponent(orderId)}/receipt`;

  useEffect(() => {
    closeButton.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCloseRef.current();
    };
    document.addEventListener('keydown', onKeyDown);
    let cancelled = false;
    let objectUrl = '';
    fetch(receiptUrl, {credentials: 'same-origin'})
      .then(async response => {
        if (!response.ok) throw new Error('Chekni ochib bo‘lmadi. Bot ulanishini tekshiring.');
        const mime = response.headers.get('Content-Type')?.split(';')[0].trim() || '';
        if (!['application/pdf', 'image/png', 'image/jpeg'].includes(mime)) throw new Error('Chek formati qo‘llab-quvvatlanmaydi.');
        const blob = await response.blob();
        if (cancelled) return;
        objectUrl = URL.createObjectURL(blob);
        setPreview({url: objectUrl, mime});
      })
      .catch(reason => {if (!cancelled) setError((reason as Error).message);});
    return () => {
      cancelled = true;
      document.removeEventListener('keydown', onKeyDown);
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [receiptUrl]);

  return <div className="receipt-backdrop" onMouseDown={event => {if (event.target === event.currentTarget) onClose();}}>
    <section className="receipt-dialog" role="dialog" aria-modal="true" aria-label={`#${orderId} to‘lov cheki`}>
      <header><h2>To‘lov cheki · #{orderId}</h2><button ref={closeButton} type="button" className="add-option" onClick={onClose} aria-label="Chekni yopish">Yopish ×</button></header>
      {error && <p className="error" role="alert">{error}</p>}
      {!error && !preview && <p role="status">Chek yuklanmoqda…</p>}
      {preview?.mime === 'application/pdf' && <iframe className="receipt-document" src={preview.url} title={`#${orderId} to‘lov cheki PDF`}/>}
      {preview && preview.mime !== 'application/pdf' && <img className="receipt-image" src={preview.url} alt={`#${orderId} to‘lov cheki`}/>}
      {preview?.mime === 'application/pdf' && <a className="bot-receipt" href={receiptUrl} target="_blank" rel="noreferrer">PDFni alohida ochish ↗</a>}
    </section>
  </div>;
}
