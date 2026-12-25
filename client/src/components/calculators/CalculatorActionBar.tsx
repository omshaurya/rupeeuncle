import { useState } from "react";
import { Download, FileSpreadsheet, Printer, Share2, Check } from "lucide-react";

interface Props {
  onDownloadPdf: () => Promise<void>;
  onDownloadCsv: () => Promise<void>;
  onPrint: () => Promise<void>;
  onShare: () => Promise<void>;
  shareUrl: () => string;
}

export default function CalculatorActionBar({
  onDownloadPdf,
  onDownloadCsv,
  onPrint,
  onShare,
  shareUrl,
}: Props) {
  const [copied, setCopied] = useState(false);

  const [failed, setFailed] = useState(false);
  const download = async (save: () => Promise<void>) => {
    try {
      setFailed(false);
      await save();
    } catch {
      setFailed(true);
    }
  };

  const [manual, setManual] = useState(false);
  const handleShare = async () => {
    try {
      await onShare();
      setCopied(true);
      setManual(false);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setManual(true);
    }
  };

  const button = "flex min-h-12 items-center justify-center gap-2 rounded border border-ink px-4 font-semibold transition-colors hover:bg-ink hover:text-paper";
  return (
    <div className="print:hidden">
      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        <button onClick={() => download(onDownloadPdf)} className={button}><Download size={18} />PDF</button>
        <button onClick={() => download(onDownloadCsv)} className={button}><FileSpreadsheet size={18} />CSV</button>
        <button onClick={onPrint} className={button}><Printer size={18} />Print</button>
        <button onClick={handleShare} className={button}>
          {copied ? <Check size={18} /> : <Share2 size={18} />}
          <span aria-live="polite">{copied ? "Link copied" : "Copy link"}</span>
        </button>
      </div>
      <p className="mt-2 text-sm text-muted">Anyone with the link can see the amounts you entered.</p>
      {failed && <p role="alert" className="mt-3 font-semibold">The report couldn’t be made. Check your connection and try again.</p>}
      {manual && <label className="mt-3 block font-semibold">
        Copy this link
        <input readOnly className="field mt-1 font-normal" value={shareUrl()} onFocus={e => e.target.select()} />
      </label>}
    </div>
  );
}
