import React, { useEffect, useRef } from 'react';

const resumeUrl = '/Abhishek-Kumar-CV.pdf';

export default function ResumeModal({ isOpen, onClose }) {
  const dialog = useRef(null);

  useEffect(() => {
    if (isOpen) dialog.current.showModal();
    else dialog.current.close();
  }, [isOpen]);

  return (
    <dialog ref={dialog} aria-labelledby="resume-title" onCancel={onClose}
      className="fixed inset-0 m-auto w-[94vw] max-w-4xl rounded-xl bg-white text-slate-900 dark:bg-slate-900 dark:text-white backdrop:bg-black/70">
      {isOpen && <>
        <header className="flex flex-wrap items-center gap-4 p-4">
          <h2 id="resume-title" className="mr-auto font-bold">Abhishek Kumar · CV</h2>
          <a className="underline" href={resumeUrl} target="_blank" rel="noreferrer">Open PDF</a>
          <a className="underline" href={resumeUrl} download>Download CV</a>
          <button type="button" onClick={onClose}>Close</button>
        </header>
        <iframe title="Abhishek Kumar’s CV" src={resumeUrl} className="block h-[70vh] w-full" />
      </>}
    </dialog>
  );
}
