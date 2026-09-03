import React, { useState } from "react";
import { Dialog, Fade } from "@mui/material";

const REASONS = [
  { key: "fit", icon: "📏", label: "Doesn't fit" },
  { key: "mismatch", icon: "📋", label: "Not as described" },
  { key: "mind", icon: "💭", label: "Changed my mind" },
  { key: "damaged", icon: "📦", label: "Arrived damaged" },
  { key: "wrong", icon: "❌", label: "Wrong item received" },
  { key: "other", icon: "✏️", label: "Other" },
];

interface ReturnReasonModalProps {
  open: boolean;
  productName?: string;
  onClose: () => void;
  onSubmit: (reason: string) => void;
}

export default function ReturnReasonModal(props: ReturnReasonModalProps) {
  const { open, productName, onClose, onSubmit } = props;
  const [selected, setSelected] = useState<string>("");
  const [details, setDetails] = useState<string>("");

  const reset = () => {
    setSelected("");
    setDetails("");
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleSubmit = () => {
    const reasonLabel = REASONS.find((r) => r.key === selected)?.label ?? "";
    const reason = details.trim() ? `${reasonLabel} — ${details.trim()}` : reasonLabel;
    onSubmit(reason);
    reset();
  };

  return (
    <Dialog open={open} onClose={handleClose} TransitionComponent={Fade} maxWidth={false} PaperProps={{ sx: { borderRadius: "20px" } }}>
      <div className={"return-modal"}>
        <div className={"return-modal-icon"}>↩</div>
        <h3>Return this item?</h3>
        <p className={"return-modal-sub"}>
          {productName ? <>Tell us what went wrong with <b>{productName}</b> — it helps us do better.</> : "Tell us what went wrong — it helps us do better."}
        </p>

        <div className={"return-reason-grid"}>
          {REASONS.map((r) => (
            <button
              key={r.key}
              type={"button"}
              className={selected === r.key ? "return-reason-chip active" : "return-reason-chip"}
              onClick={() => setSelected(r.key)}
            >
              <span className={"return-reason-emoji"}>{r.icon}</span>
              {r.label}
            </button>
          ))}
        </div>

        <label className={"return-detail-label"}>Additional details (optional)</label>
        <textarea
          className={"return-detail-input"}
          placeholder={"E.g. the fabric felt thinner than expected..."}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          rows={3}
        />

        <div className={"return-modal-actions"}>
          <button type={"button"} className={"return-modal-cancel"} onClick={handleClose}>Keep item</button>
          <button type={"button"} className={"return-modal-submit"} disabled={!selected} onClick={handleSubmit}>
            Submit Return
          </button>
        </div>
      </div>
    </Dialog>
  );
}
