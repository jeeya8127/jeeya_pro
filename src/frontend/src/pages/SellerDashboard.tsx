import { ExternalBlob } from "@/backend";
import type { NotePublic, SellerReputationPublic } from "@/backend";
import type { Backend } from "@/backend";
import { NoteApprovalStatus } from "@/backend";

// Extended actor type for new backend methods not yet in generated bindings
type BackendWithVerification = Backend & {
  isSellerVerified(userId: { toText: () => string }): Promise<boolean>;
};
import { AiVerificationBadge } from "@/components/AiScoreBadge";
import { DisputeTimeline } from "@/components/DisputeTimeline";
import { EmptyState } from "@/components/EmptyState";
import { ExamBadge } from "@/components/ExamBadge";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { PaginationControls } from "@/components/PaginationControls";
import { SellerTrustBadge } from "@/components/TrustBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useAuthGuard } from "@/hooks/use-auth-guard";
import { useBackend } from "@/hooks/use-backend";
import {
  EXAM_TYPE_GROUPS,
  EXAM_TYPE_LABELS,
  ExamType,
  SUBJECTS,
} from "@/types";
import type { EarningsTrend } from "@/types";

// ─── College exam types that get fixed price ₹9 ───────────────────────────────

const COLLEGE_EXAM_TYPES = new Set<ExamType>([
  ExamType.BSc,
  ExamType.BTech,
  ExamType.BCA,
  ExamType.BBA,
  ExamType.BCom,
  ExamType.BA,
  ExamType.BEd,
  ExamType.BArch,
  ExamType.LLB,
  ExamType.MBBS,
  ExamType.BDS,
  ExamType.BPharm,
  ExamType.Nursing,
  ExamType.HotelManagement,
  ExamType.FashionDesign,
  ExamType.MassCommunication,
  ExamType.Animation,
  ExamType.BElectricalEng,
  ExamType.BMechanicalEng,
  ExamType.BCivilEng,
  ExamType.BChemicalEng,
  ExamType.BAerospaceEng,
  ExamType.BAutomobileEng,
  ExamType.BElectronicsEng,
  ExamType.BITEng,
  ExamType.BBiotech,
  ExamType.MSc,
  ExamType.MTech,
  ExamType.MBA,
  ExamType.MCA,
  ExamType.MCom,
  ExamType.MA,
  ExamType.MEd,
  ExamType.LLM,
  ExamType.MPharm,
  ExamType.MElectricalEng,
  ExamType.MMechanicalEng,
  ExamType.MCivilEng,
]);

import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import {
  AlertCircle,
  AlertTriangle,
  BarChart2,
  BookOpen,
  CheckCircle2 as CheckCircle,
  CheckCircle2,
  ChevronDown,
  Clock,
  Download,
  Edit2,
  Eye,
  EyeOff,
  FileText,
  IndianRupee,
  Layers,
  Loader2,
  MessageSquare,
  Plus,
  Receipt,
  RefreshCw,
  Scale,
  ShieldCheck,
  ShoppingCart,
  Star,
  Trash2,
  TrendingUp,
  Upload,
  X,
  XCircle,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";

// ─── Antivirus-style file validator ───────────────────────────────────────────

const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "image/jpeg",
  "image/png",
  "image/webp",
]);

const MAX_FILE_SIZE_BYTES = 50 * 1024 * 1024;

const SUSPICIOUS_PATTERNS = [
  /\.(exe|bat|cmd|sh|ps1|vbs|jar|dll|scr|pif|com|msi)(\.|\s|$)/i,
  /\.(pdf|doc|docx|jpg|png|webp)\.(exe|bat|cmd|sh|ps1|vbs|js)/i,
];

const MAGIC_SIGNATURES: Array<{
  mime: string;
  bytes: number[];
  offset: number;
}> = [
  { mime: "application/pdf", bytes: [0x25, 0x50, 0x44, 0x46], offset: 0 },
  { mime: "image/jpeg", bytes: [0xff, 0xd8, 0xff], offset: 0 },
  {
    mime: "image/png",
    bytes: [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a],
    offset: 0,
  },
  {
    mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    bytes: [0x50, 0x4b, 0x03, 0x04],
    offset: 0,
  },
  { mime: "application/msword", bytes: [0xd0, 0xcf, 0x11, 0xe0], offset: 0 },
];

type SecurityStatus =
  | { state: "idle" }
  | { state: "checking" }
  | { state: "passed" }
  | { state: "failed"; reason: string };

async function runSecurityCheck(file: File): Promise<SecurityStatus> {
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    return {
      state: "failed",
      reason: `File type "${file.type || "unknown"}" is not allowed. Only PDF, DOC, DOCX, JPG, PNG, WEBP are permitted.`,
    };
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return {
      state: "failed",
      reason: `File is too large (${(file.size / 1024 / 1024).toFixed(1)} MB). Maximum is 50 MB.`,
    };
  }
  if (file.name.length > 200) {
    return {
      state: "failed",
      reason:
        "File name is suspiciously long (over 200 characters). Please rename the file.",
    };
  }
  for (const pattern of SUSPICIOUS_PATTERNS) {
    if (pattern.test(file.name)) {
      return {
        state: "failed",
        reason: `File "${file.name}" contains a suspicious pattern (possible disguised executable).`,
      };
    }
  }
  try {
    const buffer = await file.slice(0, 12).arrayBuffer();
    const bytes = new Uint8Array(buffer);
    const sig = MAGIC_SIGNATURES.find((s) => s.mime === file.type);
    if (sig) {
      const matches = sig.bytes.every((b, i) => bytes[sig.offset + i] === b);
      if (!matches) {
        return {
          state: "failed",
          reason:
            "File content does not match its declared type. The file may be disguised or corrupted.",
        };
      }
    }
  } catch {
    /* allow upload but skip magic check */
  }
  return { state: "passed" };
}

// ─── Types ────────────────────────────────────────────────────────────────────

interface UploadFormData {
  title: string;
  subject: string;
  examType: ExamType;
  description: string;
  price: number;
  collegeName: string;
  courseType: string;
}

interface EditFormData {
  title: string;
  description: string;
  price: number;
  collegeName: string;
}

// ─── Approval Status Badge ────────────────────────────────────────────────────

function ApprovalStatusBadge({ status }: { status: NoteApprovalStatus }) {
  if (status === NoteApprovalStatus.approved) {
    return (
      <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800 gap-1 text-xs">
        <CheckCircle2 className="w-3 h-3" />
        Approved
      </Badge>
    );
  }
  if (status === NoteApprovalStatus.pending) {
    return (
      <Badge className="bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800 gap-1 text-xs">
        <Clock className="w-3 h-3" />
        Pending Review
      </Badge>
    );
  }
  return (
    <Badge className="bg-red-100 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800 gap-1 text-xs">
      <XCircle className="w-3 h-3" />
      Rejected
    </Badge>
  );
}

// ─── Stat Card ────────────────────────────────────────────────────────────────

function StatCard({
  icon: Icon,
  label,
  value,
  colorClass,
  loading,
}: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  colorClass: string;
  loading?: boolean;
}) {
  return (
    <div className="bg-card border border-border rounded-xl p-5 shadow-subtle flex items-start gap-4">
      <div className={`p-2.5 rounded-lg ${colorClass} bg-opacity-10`}>
        <Icon className={`w-5 h-5 ${colorClass}`} />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide mb-1">
          {label}
        </p>
        {loading ? (
          <Skeleton className="h-7 w-20" />
        ) : (
          <p className="text-2xl font-display font-bold text-foreground">
            {value}
          </p>
        )}
      </div>
    </div>
  );
}

// ─── Upload Form ──────────────────────────────────────────────────────────────

function UploadNoteForm({
  onSuccess,
  onCancel,
}: { onSuccess: () => void; onCancel: () => void }) {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [securityStatus, setSecurityStatus] = useState<SecurityStatus>({
    state: "idle",
  });
  const [form, setForm] = useState<UploadFormData>({
    title: "",
    subject: "",
    examType: ExamType.JEE,
    description: "",
    price: 49,
    collegeName: "",
    courseType: "",
  });

  const { data: colleges } = useQuery({
    queryKey: ["colleges"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getColleges();
    },
    enabled: !!actor,
  });

  const createNote = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      if (!selectedFile) throw new Error("No file selected");
      const bytes = new Uint8Array(await selectedFile.arrayBuffer());
      const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((pct) =>
        setUploadProgress(pct),
      );
      return actor.createNote({
        title: form.title.trim(),
        subject: form.subject.trim(),
        examType: form.examType,
        description: form.description.trim(),
        price: BigInt(form.price),
        fileId: blob,
        ...(form.collegeName.trim() && {
          collegeName: form.collegeName.trim(),
        }),
        ...(form.courseType.trim() && { courseType: form.courseType.trim() }),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["seller-notes"] });
      queryClient.invalidateQueries({ queryKey: ["my-notes-all"] });
      queryClient.invalidateQueries({ queryKey: ["earnings"] });
      queryClient.invalidateQueries({ queryKey: ["colleges"] });
      toast.success(
        "Note submitted for review! It will be visible in the marketplace once approved by the admin.",
      );
      onSuccess();
    },
    onError: (err) =>
      toast.error(err instanceof Error ? err.message : "Upload failed"),
    onSettled: () => setUploadProgress(0),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return toast.error("Title is required");
    if (!form.subject.trim()) return toast.error("Subject is required");
    if (!selectedFile) return toast.error("Please select a file to upload");
    if (securityStatus.state === "failed")
      return toast.error("Please fix the security issue before uploading");
    if (securityStatus.state !== "passed")
      return toast.error("Please wait for the security check to complete");
    if (form.price < 9 || form.price > 79)
      return toast.error("Price must be between ₹9 and ₹79");
    createNote.mutate();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    if (!file) {
      setSelectedFile(null);
      setSecurityStatus({ state: "idle" });
      return;
    }
    setSelectedFile(file);
    setSecurityStatus({ state: "checking" });
    const result = await runSecurityCheck(file);
    setSecurityStatus(result);
    if (result.state === "failed")
      toast.error(`Security check failed: ${result.reason}`);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Pending review notice */}
      <div className="flex items-start gap-2.5 p-3 rounded-lg bg-amber-50 border border-amber-200 dark:bg-amber-900/10 dark:border-amber-800/50">
        <Clock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <p className="text-xs text-amber-700 dark:text-amber-400">
          <span className="font-semibold">Pending admin review:</span> All
          uploaded notes start as inactive and require admin approval before
          appearing in the marketplace.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="upload-title">Title *</Label>
          <Input
            id="upload-title"
            placeholder="e.g. Organic Chemistry — Semester 1"
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            data-ocid="upload-title"
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="upload-subject">Subject *</Label>
          <Input
            id="upload-subject"
            list="subject-list"
            placeholder="e.g. Chemistry"
            value={form.subject}
            onChange={(e) =>
              setForm((f) => ({ ...f, subject: e.target.value }))
            }
            data-ocid="upload-subject"
            required
          />
          <datalist id="subject-list">
            {SUBJECTS.map((s) => (
              <option key={s} value={s} />
            ))}
          </datalist>
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="upload-college">
          College{" "}
          <span className="text-muted-foreground font-normal">(optional)</span>
        </Label>
        <Input
          id="upload-college"
          list="college-list-upload"
          placeholder="e.g. IIT Delhi, St. Xavier's College…"
          value={form.collegeName}
          onChange={(e) =>
            setForm((f) => ({ ...f, collegeName: e.target.value }))
          }
          data-ocid="upload-college"
        />
        <datalist id="college-list-upload">
          {colleges?.map((c) => (
            <option key={c} value={c} />
          ))}
        </datalist>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="upload-exam">Category *</Label>
          <Select
            value={form.examType}
            onValueChange={(v) =>
              setForm((f) => ({
                ...f,
                examType: v as ExamType,
                courseType: "",
                price: COLLEGE_EXAM_TYPES.has(v as ExamType) ? 9 : f.price,
              }))
            }
          >
            <SelectTrigger id="upload-exam" data-ocid="upload-exam-type">
              <SelectValue placeholder="Select category…" />
            </SelectTrigger>
            <SelectContent className="max-h-72">
              {EXAM_TYPE_GROUPS.map((group) => (
                <SelectGroup key={group.label}>
                  <SelectLabel className="text-xs uppercase tracking-wider text-muted-foreground">
                    {group.icon} {group.label}
                  </SelectLabel>
                  {group.types.map((key) => (
                    <SelectItem key={key} value={key}>
                      {EXAM_TYPE_LABELS[key]}
                    </SelectItem>
                  ))}
                </SelectGroup>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="upload-coursetype">
          Branch / Specialization{" "}
          <span className="text-muted-foreground font-normal">(optional)</span>
        </Label>
        <Input
          id="upload-coursetype"
          placeholder="e.g. Computer Science, Mechanical, Finance…"
          value={form.courseType}
          onChange={(e) =>
            setForm((f) => ({ ...f, courseType: e.target.value }))
          }
          data-ocid="upload-course-type"
        />
      </div>
      <div className="space-y-1.5">
        {COLLEGE_EXAM_TYPES.has(form.examType) ? (
          <div className="flex items-center gap-2 p-3 rounded-lg bg-primary/5 border border-primary/20">
            <IndianRupee className="w-4 h-4 text-primary shrink-0" />
            <div>
              <p className="text-sm font-semibold text-foreground">
                College notes are fixed at ₹9
              </p>
              <p className="text-xs text-muted-foreground">
                All college course notes are priced at ₹9 on this platform.
              </p>
            </div>
            <span className="ml-auto font-mono font-bold text-primary text-lg">
              ₹9
            </span>
          </div>
        ) : (
          <>
            <Label htmlFor="upload-price">
              Price (₹9–₹79):{" "}
              <span className="font-bold text-accent">₹{form.price}</span>
            </Label>
            <div className="flex items-center gap-3">
              <input
                id="upload-price"
                type="range"
                min={9}
                max={79}
                step={1}
                value={form.price}
                onChange={(e) =>
                  setForm((f) => ({ ...f, price: Number(e.target.value) }))
                }
                className="flex-1 accent-[oklch(var(--accent))]"
                data-ocid="upload-price-slider"
              />
              <Input
                type="number"
                min={9}
                max={79}
                value={form.price}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    price: Math.min(79, Math.max(9, Number(e.target.value))),
                  }))
                }
                className="w-20 text-center"
                data-ocid="upload-price-input"
              />
            </div>
          </>
        )}
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="upload-desc">Description *</Label>
        <Textarea
          id="upload-desc"
          placeholder="Describe what's included in your notes, topics covered, note format..."
          rows={3}
          value={form.description}
          onChange={(e) =>
            setForm((f) => ({ ...f, description: e.target.value }))
          }
          data-ocid="upload-description"
          required
        />
      </div>
      <div className="space-y-1.5">
        <Label>Note File (PDF / DOCX) *</Label>
        <button
          type="button"
          className={`w-full border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-smooth hover:border-primary/60 hover:bg-primary/5 ${selectedFile ? "border-secondary/60 bg-secondary/5" : "border-border"}`}
          onClick={() => fileInputRef.current?.click()}
          aria-label="Upload note file"
          data-ocid="upload-file-drop"
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.webp"
            className="hidden"
            onChange={handleFileChange}
            data-ocid="upload-file-input"
          />
          {selectedFile ? (
            <div className="flex items-center justify-center gap-3">
              <FileText className="w-6 h-6 text-secondary" />
              <div className="text-left min-w-0">
                <p className="font-medium text-sm text-foreground truncate max-w-[200px]">
                  {selectedFile.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedFile(null);
                  setSecurityStatus({ state: "idle" });
                }}
                className="ml-auto p-1 rounded-full hover:bg-muted transition-colors"
                aria-label="Remove file"
              >
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
          ) : (
            <>
              <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm font-medium text-foreground">
                Click to upload or drag & drop
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                PDF, DOC, DOCX up to 50MB
              </p>
            </>
          )}
        </button>
        {securityStatus.state === "checking" && (
          <div
            className="flex items-center gap-2 text-xs text-muted-foreground px-1"
            data-ocid="upload-security-checking"
          >
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            <span>Running security check…</span>
          </div>
        )}
        {securityStatus.state === "passed" && (
          <div
            className="flex items-center gap-2 text-xs font-medium text-emerald-700 px-1"
            data-ocid="upload-security-passed"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Security check passed ✓</span>
          </div>
        )}
        {securityStatus.state === "failed" && (
          <div
            className="flex items-start gap-2 text-xs font-medium text-destructive px-1"
            data-ocid="upload-security-failed"
            role="alert"
          >
            <AlertCircle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
            <span>Security check failed: {securityStatus.reason}</span>
          </div>
        )}
        {createNote.isPending && uploadProgress > 0 && (
          <div className="space-y-1.5" data-ocid="upload-progress">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Uploading...</span>
              <span>{uploadProgress}%</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-primary rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${uploadProgress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        )}
      </div>
      <div className="flex gap-3 pt-2">
        <Button
          type="button"
          variant="outline"
          className="flex-1"
          onClick={onCancel}
          disabled={createNote.isPending}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90"
          disabled={createNote.isPending}
          data-ocid="upload-submit"
        >
          {createNote.isPending ? (
            <>Uploading…</>
          ) : (
            <>
              <Upload className="w-4 h-4 mr-2" />
              Submit for Review
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

// ─── Bulk Upload Slot ─────────────────────────────────────────────────────────

interface BulkSlot {
  id: number;
  title: string;
  subject: string;
  examType: ExamType;
  description: string;
  price: number;
  file: File | null;
  securityStatus: SecurityStatus;
}

let slotCounter = 0;

function defaultSlot(): BulkSlot {
  return {
    id: ++slotCounter,
    title: "",
    subject: "",
    examType: ExamType.JEE,
    description: "",
    price: 49,
    file: null,
    securityStatus: { state: "idle" },
  };
}

function BulkUploadForm({
  onSuccess,
  onCancel,
}: { onSuccess: (titles: string[]) => void; onCancel: () => void }) {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  const [slots, setSlots] = useState<BulkSlot[]>([defaultSlot()]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successBanner, setSuccessBanner] = useState<string[] | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileRefs = useRef<(HTMLInputElement | null)[]>([]);

  const updateSlot = (idx: number, patch: Partial<BulkSlot>) => {
    setSlots((prev) =>
      prev.map((s, i) => (i === idx ? { ...s, ...patch } : s)),
    );
  };

  const handleFileChange = async (idx: number, file: File | null) => {
    if (!file) {
      updateSlot(idx, { file: null, securityStatus: { state: "idle" } });
      return;
    }
    updateSlot(idx, { file, securityStatus: { state: "checking" } });
    const result = await runSecurityCheck(file);
    updateSlot(idx, { securityStatus: result });
    if (result.state === "failed")
      toast.error(`Slot ${idx + 1}: ${result.reason}`);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    for (let i = 0; i < slots.length; i++) {
      const s = slots[i];
      if (!s.title.trim()) {
        toast.error(`Slot ${i + 1}: Title is required`);
        return;
      }
      if (!s.subject.trim()) {
        toast.error(`Slot ${i + 1}: Subject is required`);
        return;
      }
      if (!s.file) {
        toast.error(`Slot ${i + 1}: Please select a file`);
        return;
      }
      if (s.securityStatus.state === "failed") {
        toast.error(`Slot ${i + 1}: Security check failed`);
        return;
      }
      if (s.securityStatus.state !== "passed") {
        toast.error(`Slot ${i + 1}: Security check pending`);
        return;
      }
    }
    if (!actor) {
      toast.error("Not connected");
      return;
    }
    setIsSubmitting(true);
    try {
      const inputs = await Promise.all(
        slots.map(async (s) => {
          const bytes = new Uint8Array(await s.file!.arrayBuffer());
          const blob = ExternalBlob.fromBytes(bytes);
          return {
            title: s.title.trim(),
            subject: s.subject.trim(),
            examType: s.examType,
            description: s.description.trim(),
            price: BigInt(COLLEGE_EXAM_TYPES.has(s.examType) ? 9 : s.price),
            fileId: blob,
          };
        }),
      );
      const result = await actor.createNotesBulk(inputs);
      if (result.__kind__ === "ok") {
        const titles = result.ok.map((n) => n.title);
        queryClient.invalidateQueries({ queryKey: ["seller-notes"] });
        queryClient.invalidateQueries({ queryKey: ["my-notes-all"] });
        queryClient.invalidateQueries({ queryKey: ["earnings"] });
        setSuccessBanner(titles);
        onSuccess(titles);
      } else {
        setErrorMsg(result.err);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Bulk upload failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Pending review notice */}
      <div className="flex items-start gap-2.5 p-3 rounded-lg bg-amber-50 border border-amber-200 dark:bg-amber-900/10 dark:border-amber-800/50">
        <Clock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <p className="text-xs text-amber-700 dark:text-amber-400">
          <span className="font-semibold">Pending admin review:</span> All
          uploaded notes start as inactive and require admin approval before
          appearing in the marketplace.
        </p>
      </div>
      {successBanner && (
        <div
          className="rounded-lg bg-emerald-50 border border-emerald-200 p-4"
          data-ocid="bulk-success-banner"
        >
          <div className="flex items-start gap-2">
            <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-emerald-800 text-sm">
                Notes submitted for review!
              </p>
              <ul className="mt-1.5 space-y-0.5">
                {successBanner.map((t) => (
                  <li key={t} className="text-xs text-emerald-700">
                    • {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
      {errorMsg && (
        <div
          className="rounded-lg bg-destructive/10 border border-destructive/30 p-3 flex items-start gap-2"
          data-ocid="bulk-error-banner"
        >
          <AlertCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
          <p className="text-sm text-destructive">{errorMsg}</p>
        </div>
      )}

      <div className="space-y-4">
        {slots.map((slot, idx) => (
          <div
            key={slot.id}
            className="border border-border rounded-xl p-4 space-y-3 bg-muted/20"
            data-ocid={`bulk-slot-${idx}`}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-foreground flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-primary" /> Note {idx + 1}
              </span>
              {slots.length > 1 && (
                <button
                  type="button"
                  onClick={() => setSlots((p) => p.filter((_, i) => i !== idx))}
                  className="p-1.5 rounded-lg hover:bg-muted transition-colors"
                  aria-label="Remove slot"
                >
                  <X className="w-3.5 h-3.5 text-muted-foreground" />
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label className="text-xs">Title *</Label>
                <Input
                  placeholder="Note title"
                  value={slot.title}
                  onChange={(e) => updateSlot(idx, { title: e.target.value })}
                  data-ocid={`bulk-title-${idx}`}
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Subject *</Label>
                <Input
                  list={`bulk-subjects-${idx}`}
                  placeholder="e.g. Chemistry"
                  value={slot.subject}
                  onChange={(e) => updateSlot(idx, { subject: e.target.value })}
                  data-ocid={`bulk-subject-${idx}`}
                />
                <datalist id={`bulk-subjects-${idx}`}>
                  {SUBJECTS.map((s) => (
                    <option key={s} value={s} />
                  ))}
                </datalist>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label className="text-xs">Category *</Label>
                <Select
                  value={slot.examType}
                  onValueChange={(v) =>
                    updateSlot(idx, {
                      examType: v as ExamType,
                      price: COLLEGE_EXAM_TYPES.has(v as ExamType)
                        ? 9
                        : slot.price,
                    })
                  }
                >
                  <SelectTrigger data-ocid={`bulk-exam-${idx}`}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="max-h-64">
                    {EXAM_TYPE_GROUPS.map((group) => (
                      <SelectGroup key={group.label}>
                        <SelectLabel className="text-xs uppercase tracking-wider text-muted-foreground">
                          {group.icon} {group.label}
                        </SelectLabel>
                        {group.types.map((key) => (
                          <SelectItem key={key} value={key}>
                            {EXAM_TYPE_LABELS[key]}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1">
                {COLLEGE_EXAM_TYPES.has(slot.examType) ? (
                  <div className="flex items-center gap-1.5 p-2 rounded-lg bg-primary/5 border border-primary/20 mt-5">
                    <IndianRupee className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span className="text-xs font-semibold text-primary">
                      College notes fixed at ₹9
                    </span>
                  </div>
                ) : (
                  <>
                    <Label className="text-xs">
                      Price:{" "}
                      <span className="font-bold text-accent">
                        ₹{slot.price}
                      </span>
                    </Label>
                    <input
                      type="range"
                      min={9}
                      max={79}
                      step={1}
                      value={slot.price}
                      onChange={(e) =>
                        updateSlot(idx, { price: Number(e.target.value) })
                      }
                      className="w-full accent-[oklch(var(--accent))]"
                      data-ocid={`bulk-price-${idx}`}
                    />
                  </>
                )}
              </div>
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Description *</Label>
              <Textarea
                placeholder="Describe topics, format, what's included…"
                rows={2}
                value={slot.description}
                onChange={(e) =>
                  updateSlot(idx, { description: e.target.value })
                }
                data-ocid={`bulk-desc-${idx}`}
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">File (PDF / DOCX / Image) *</Label>
              <button
                type="button"
                className={`w-full border-2 border-dashed rounded-lg p-3 text-center cursor-pointer transition-smooth hover:border-primary/60 hover:bg-primary/5 ${slot.file ? "border-secondary/60 bg-secondary/5" : "border-border"}`}
                onClick={() => fileRefs.current[idx]?.click()}
                onKeyDown={(e) =>
                  e.key === "Enter" && fileRefs.current[idx]?.click()
                }
                data-ocid={`bulk-file-drop-${idx}`}
                aria-label="Upload note file"
              >
                <input
                  ref={(el) => {
                    fileRefs.current[idx] = el;
                  }}
                  type="file"
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.webp"
                  className="hidden"
                  onChange={(e) =>
                    handleFileChange(idx, e.target.files?.[0] ?? null)
                  }
                />
                {slot.file ? (
                  <div className="flex items-center gap-2 justify-center">
                    <FileText className="w-4 h-4 text-secondary shrink-0" />
                    <span className="text-xs text-foreground truncate max-w-[180px]">
                      {slot.file.name}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleFileChange(idx, null);
                      }}
                      className="ml-auto"
                      aria-label="Remove file"
                    >
                      <X className="w-3.5 h-3.5 text-muted-foreground" />
                    </button>
                  </div>
                ) : (
                  <p className="text-xs text-muted-foreground">
                    Click to select file
                  </p>
                )}
              </button>
              {slot.securityStatus.state === "checking" && (
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <Loader2 className="w-3 h-3 animate-spin" />
                  Checking…
                </p>
              )}
              {slot.securityStatus.state === "passed" && (
                <p className="text-xs text-emerald-700 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" />
                  Passed ✓
                </p>
              )}
              {slot.securityStatus.state === "failed" && (
                <p className="text-xs text-destructive flex items-center gap-1">
                  <AlertCircle className="w-3 h-3 shrink-0" />
                  {slot.securityStatus.reason}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {slots.length < 10 && (
        <Button
          type="button"
          variant="outline"
          className="w-full gap-2"
          onClick={() => setSlots((p) => [...p, defaultSlot()])}
          data-ocid="bulk-add-slot"
        >
          <Plus className="w-4 h-4" /> Add Another Note ({slots.length}/10)
        </Button>
      )}

      <div className="flex gap-3 pt-2">
        <Button
          type="button"
          variant="outline"
          className="flex-1"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90"
          disabled={isSubmitting}
          data-ocid="bulk-submit"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Uploading…
            </>
          ) : (
            <>
              <Layers className="w-4 h-4 mr-2" />
              Submit {slots.length} Note{slots.length > 1 ? "s" : ""} for Review
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

// ─── Earnings Chart ───────────────────────────────────────────────────────────

function EarningsChart() {
  const { actor } = useBackend();
  const [period, setPeriod] = useState<"weekly" | "monthly">("weekly");
  const [tooltip, setTooltip] = useState<{
    idx: number;
    x: number;
    y: number;
  } | null>(null);

  const numWeeks = period === "weekly" ? 12 : 52;

  const { data: trend, isLoading } = useQuery<EarningsTrend>({
    queryKey: ["earnings-trend", numWeeks],
    queryFn: async () => {
      if (!actor) return { periods: [], totalEarned: BigInt(0) };
      return actor.getMyEarningsTrend(BigInt(numWeeks));
    },
    enabled: !!actor,
  });

  const periods = trend?.periods ?? [];
  const maxAmt =
    periods.length > 0 ? Math.max(...periods.map((p) => Number(p.amount))) : 1;
  const visible = periods.slice(-12);

  return (
    <div
      className="bg-card border border-border rounded-xl shadow-subtle overflow-hidden"
      data-ocid="earnings-chart"
    >
      <div className="px-5 py-4 border-b border-border/60 bg-muted/20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h3 className="font-display font-semibold text-foreground flex items-center gap-2">
          <BarChart2 className="w-4 h-4 text-primary" />
          Earnings Trend
        </h3>
        <div className="flex items-center gap-2 bg-muted rounded-lg p-1 w-fit">
          <button
            type="button"
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${period === "weekly" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
            onClick={() => setPeriod("weekly")}
            data-ocid="trend-toggle-weekly"
          >
            Weekly
          </button>
          <button
            type="button"
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${period === "monthly" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
            onClick={() => setPeriod("monthly")}
            data-ocid="trend-toggle-monthly"
          >
            Monthly
          </button>
        </div>
      </div>

      <div className="p-5">
        {isLoading ? (
          <div className="flex items-end gap-2 h-32">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
              <Skeleton
                key={i}
                className="flex-1 rounded-t-md"
                style={{ height: `${30 + Math.random() * 70}%` }}
              />
            ))}
          </div>
        ) : visible.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-32 text-muted-foreground">
            <BarChart2 className="w-8 h-8 mb-2 opacity-30" />
            <p className="text-sm">No earnings data yet</p>
          </div>
        ) : (
          <div className="relative">
            <div
              className="flex items-end gap-1.5 h-32 relative"
              onMouseLeave={() => setTooltip(null)}
            >
              {visible.map((p, i) => {
                const amt = Number(p.amount);
                const pct = maxAmt > 0 ? (amt / maxAmt) * 100 : 0;
                return (
                  <div
                    key={`${p.periodLabel}-${i}`}
                    className="flex-1 flex flex-col items-center gap-1 group relative"
                    onMouseEnter={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      setTooltip({ idx: i, x: rect.left, y: rect.top });
                    }}
                  >
                    {tooltip?.idx === i && (
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 z-10 bg-popover border border-border rounded-md px-2 py-1 shadow-md whitespace-nowrap pointer-events-none">
                        <p className="text-xs font-semibold text-foreground">
                          ₹{amt.toLocaleString("en-IN")}
                        </p>
                        <p className="text-[10px] text-muted-foreground">
                          {p.periodLabel}
                        </p>
                      </div>
                    )}
                    <div className="w-full flex items-end flex-1">
                      <div
                        className="w-full rounded-t-md transition-all duration-500 cursor-pointer hover:opacity-90"
                        style={{
                          height: `${Math.max(pct, 4)}%`,
                          background:
                            "linear-gradient(to top, oklch(var(--primary)), oklch(var(--secondary)))",
                          minHeight: "4px",
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex gap-1.5 mt-2">
              {visible.map((p, i) => (
                <div
                  key={`label-${p.periodLabel}-${i}`}
                  className="flex-1 text-center"
                >
                  <span className="text-[9px] text-muted-foreground leading-none block truncate">
                    {p.periodLabel}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
        {trend && Number(trend.totalEarned) > 0 && (
          <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between">
            <span className="text-xs text-muted-foreground">
              Total over period
            </span>
            <span className="text-sm font-mono font-bold text-secondary">
              ₹{Number(trend.totalEarned).toLocaleString("en-IN")}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Edit Modal ───────────────────────────────────────────────────────────────

function EditNoteModal({
  note,
  onClose,
}: { note: NotePublic; onClose: () => void }) {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  const [form, setForm] = useState<EditFormData>({
    title: note.title,
    description: note.description,
    price: Number(note.price),
    collegeName: note.collegeName ?? "",
  });

  const { data: colleges } = useQuery({
    queryKey: ["colleges"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getColleges();
    },
    enabled: !!actor,
  });

  const updateNote = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      return actor.updateNote({
        id: note.id,
        title: form.title.trim(),
        description: form.description.trim(),
        price: BigInt(form.price),
        collegeName: form.collegeName.trim() || undefined,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["seller-notes"] });
      queryClient.invalidateQueries({ queryKey: ["my-notes-all"] });
      queryClient.invalidateQueries({ queryKey: ["colleges"] });
      toast.success("Note updated successfully");
      onClose();
    },
    onError: () => toast.error("Failed to update note"),
  });

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-lg" data-ocid="edit-note-modal">
        <DialogHeader>
          <DialogTitle className="font-display flex items-center gap-2">
            <Edit2 className="w-5 h-5 text-primary" />
            Edit Note
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="space-y-1.5">
            <Label htmlFor="edit-title">Title</Label>
            <Input
              id="edit-title"
              value={form.title}
              onChange={(e) =>
                setForm((f) => ({ ...f, title: e.target.value }))
              }
              data-ocid="edit-title-input"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="edit-college">
              College{" "}
              <span className="text-muted-foreground font-normal">
                (optional)
              </span>
            </Label>
            <Input
              id="edit-college"
              list="college-list-edit"
              placeholder="e.g. IIT Delhi, St. Xavier's College…"
              value={form.collegeName}
              onChange={(e) =>
                setForm((f) => ({ ...f, collegeName: e.target.value }))
              }
              data-ocid="edit-college-input"
            />
            <datalist id="college-list-edit">
              {colleges?.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="edit-desc">Description</Label>
            <Textarea
              id="edit-desc"
              rows={3}
              value={form.description}
              onChange={(e) =>
                setForm((f) => ({ ...f, description: e.target.value }))
              }
              data-ocid="edit-description-input"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="edit-price">
              Price:{" "}
              <span className="font-bold text-accent">₹{form.price}</span>
            </Label>
            <div className="flex items-center gap-3">
              <input
                id="edit-price"
                type="range"
                min={9}
                max={79}
                step={1}
                value={form.price}
                onChange={(e) =>
                  setForm((f) => ({ ...f, price: Number(e.target.value) }))
                }
                className="flex-1 accent-[oklch(var(--accent))]"
                data-ocid="edit-price-slider"
              />
              <Input
                type="number"
                min={9}
                max={79}
                value={form.price}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    price: Math.min(79, Math.max(9, Number(e.target.value))),
                  }))
                }
                className="w-20 text-center"
                data-ocid="edit-price-input"
              />
            </div>
          </div>
        </div>
        <DialogFooter className="gap-2">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={updateNote.isPending}
          >
            Cancel
          </Button>
          <Button
            onClick={() => updateNote.mutate()}
            disabled={updateNote.isPending}
            data-ocid="edit-save-btn"
          >
            {updateNote.isPending ? "Saving…" : "Save Changes"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Delete Dialog ────────────────────────────────────────────────────────────

function DeleteConfirmDialog({
  note,
  onClose,
}: { note: NotePublic; onClose: () => void }) {
  const { actor } = useBackend();
  const queryClient = useQueryClient();

  const deleteNote = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteNote(note.id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["seller-notes"] });
      queryClient.invalidateQueries({ queryKey: ["my-notes-all"] });
      queryClient.invalidateQueries({ queryKey: ["earnings"] });
      toast.success("Note deleted");
      onClose();
    },
    onError: () => toast.error("Failed to delete note"),
  });

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-sm" data-ocid="delete-note-modal">
        <DialogHeader>
          <DialogTitle className="font-display flex items-center gap-2 text-destructive">
            <AlertTriangle className="w-5 h-5" />
            Delete Note
          </DialogTitle>
        </DialogHeader>
        <div className="py-2 space-y-2">
          <p className="text-sm text-foreground">
            Are you sure you want to delete{" "}
            <span className="font-semibold">"{note.title}"</span>?
          </p>
          <p className="text-xs text-muted-foreground">
            This action cannot be undone. Buyers who already purchased this note
            will retain access.
          </p>
        </div>
        <DialogFooter className="gap-2">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={deleteNote.isPending}
          >
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={() => deleteNote.mutate()}
            disabled={deleteNote.isPending}
            data-ocid="delete-confirm-btn"
          >
            {deleteNote.isPending ? "Deleting…" : "Delete Note"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── My Notes Table (with approval status) ───────────────────────────────────

function MyNotesTable({
  notes,
  onEdit,
  onDelete,
  onToggle,
  onFeature,
  onResubmit,
  resubmittingId,
}: {
  notes: NotePublic[];
  onEdit: (note: NotePublic) => void;
  onDelete: (note: NotePublic) => void;
  onToggle: (note: NotePublic) => void;
  onFeature: (note: NotePublic) => void;
  onResubmit: (note: NotePublic) => void;
  resubmittingId: bigint | null;
}) {
  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden shadow-subtle">
      {/* Desktop table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-muted/50 border-b border-border">
              <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                Title / Subject
              </th>
              <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                Exam
              </th>
              <th className="text-right px-4 py-3 font-semibold text-muted-foreground">
                Price
              </th>
              <th className="text-right px-4 py-3 font-semibold text-muted-foreground">
                Sales
              </th>
              <th className="text-center px-4 py-3 font-semibold text-muted-foreground">
                Approval
              </th>
              <th className="text-center px-4 py-3 font-semibold text-muted-foreground">
                Status
              </th>
              <th className="text-center px-4 py-3 font-semibold text-muted-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {notes.map((note, idx) => (
              <tr
                key={note.id.toString()}
                className={`border-b border-border/60 transition-colors hover:bg-muted/30 ${idx % 2 !== 0 ? "bg-muted/10" : ""}`}
                data-ocid={`note-row-${note.id}`}
              >
                <td className="px-4 py-3">
                  <p className="font-medium text-foreground line-clamp-1 max-w-[200px]">
                    {note.title}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {note.subject}
                    {note.collegeName && (
                      <span className="ml-1.5 inline-flex items-center gap-0.5 text-primary/70">
                        · {note.collegeName}
                      </span>
                    )}
                  </p>
                  {/* Rejection reason inline */}
                  {note.approvalStatus === NoteApprovalStatus.rejected &&
                    note.rejectionReason && (
                      <div
                        className="mt-1.5 flex items-start gap-1.5 text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40 rounded-md px-2 py-1.5 max-w-xs"
                        data-ocid={`rejection-reason-${note.id}`}
                      >
                        <AlertCircle className="w-3 h-3 shrink-0 mt-0.5" />
                        <span className="line-clamp-2">
                          {note.rejectionReason}
                        </span>
                      </div>
                    )}
                </td>
                <td className="px-4 py-3">
                  <ExamBadge examType={note.examType} />
                </td>
                <td className="px-4 py-3 text-right font-mono font-semibold text-foreground">
                  ₹{Number(note.price)}
                </td>
                <td className="px-4 py-3 text-right text-muted-foreground">
                  {Number(note.salesCount)}
                </td>
                <td className="px-4 py-3 text-center">
                  <ApprovalStatusBadge status={note.approvalStatus} />
                </td>
                <td className="px-4 py-3 text-center">
                  <button
                    type="button"
                    onClick={() => onToggle(note)}
                    className="transition-smooth"
                    aria-label={
                      note.isActive ? "Deactivate note" : "Activate note"
                    }
                    data-ocid={`toggle-status-${note.id}`}
                    disabled={
                      note.approvalStatus !== NoteApprovalStatus.approved
                    }
                  >
                    <Badge
                      variant={note.isActive ? "default" : "secondary"}
                      className={`cursor-pointer text-xs ${note.isActive ? "bg-secondary/15 text-secondary border-secondary/30 hover:bg-secondary/25" : "hover:bg-muted"} ${note.approvalStatus !== NoteApprovalStatus.approved ? "opacity-50 cursor-not-allowed" : ""}`}
                    >
                      {note.isActive ? (
                        <>
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                          Active
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3 h-3 mr-1" />
                          Inactive
                        </>
                      )}
                    </Badge>
                  </button>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-center gap-1.5 flex-wrap">
                    {note.approvalStatus === NoteApprovalStatus.rejected && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-8 px-2 text-xs gap-1 text-blue-600 border-blue-300 hover:bg-blue-50 hover:text-blue-700 dark:text-blue-400 dark:border-blue-700 dark:hover:bg-blue-900/20"
                        onClick={() => onResubmit(note)}
                        disabled={resubmittingId === note.id}
                        aria-label="Resubmit note for review"
                        data-ocid={`resubmit-note-${note.id}`}
                      >
                        {resubmittingId === note.id ? (
                          <Loader2 className="w-3 h-3 animate-spin" />
                        ) : (
                          <RefreshCw className="w-3 h-3" />
                        )}
                        Resubmit
                      </Button>
                    )}
                    {note.isFeatured ? (
                      <Badge className="bg-amber-400/20 text-amber-700 border-amber-400/40 dark:text-amber-400 text-xs gap-1 whitespace-nowrap">
                        ⭐ Featured
                      </Badge>
                    ) : (
                      note.approvalStatus === NoteApprovalStatus.approved && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 px-2 text-xs hover:bg-amber-400/10 hover:text-amber-700 text-muted-foreground gap-1 whitespace-nowrap"
                          onClick={() => onFeature(note)}
                          aria-label="Feature note"
                          data-ocid={`feature-note-${note.id}`}
                        >
                          ⭐ Feature (₹49)
                        </Button>
                      )
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 hover:bg-primary/10 hover:text-primary"
                      onClick={() => onEdit(note)}
                      aria-label="Edit note"
                      data-ocid={`edit-note-${note.id}`}
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 hover:bg-destructive/10 hover:text-destructive"
                      onClick={() => onDelete(note)}
                      aria-label="Delete note"
                      data-ocid={`delete-note-${note.id}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden divide-y divide-border">
        {notes.map((note) => (
          <div
            key={note.id.toString()}
            className="p-4 space-y-3"
            data-ocid={`note-card-mobile-${note.id}`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="font-semibold text-foreground text-sm line-clamp-1">
                  {note.title}
                </p>
                <p className="text-xs text-muted-foreground">
                  {note.subject}
                  {note.collegeName && (
                    <span className="ml-1.5 text-primary/70">
                      · {note.collegeName}
                    </span>
                  )}
                </p>
              </div>
              <ExamBadge examType={note.examType} />
            </div>
            {/* Rejection reason on mobile */}
            {note.approvalStatus === NoteApprovalStatus.rejected &&
              note.rejectionReason && (
                <div
                  className="flex items-start gap-1.5 text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40 rounded-md px-2 py-1.5"
                  data-ocid={`mobile-rejection-reason-${note.id}`}
                >
                  <AlertCircle className="w-3 h-3 shrink-0 mt-0.5" />
                  <span>{note.rejectionReason}</span>
                </div>
              )}
            <div className="flex items-center gap-3 text-sm flex-wrap">
              <span className="font-mono font-bold text-foreground">
                ₹{Number(note.price)}
              </span>
              <span className="text-muted-foreground">
                {Number(note.salesCount)} sales
              </span>
              <ApprovalStatusBadge status={note.approvalStatus} />
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => onToggle(note)}
                disabled={note.approvalStatus !== NoteApprovalStatus.approved}
                data-ocid={`mobile-toggle-${note.id}`}
              >
                <Badge
                  variant={note.isActive ? "default" : "secondary"}
                  className={`text-xs cursor-pointer ${note.isActive ? "bg-secondary/15 text-secondary border-secondary/30" : ""} ${note.approvalStatus !== NoteApprovalStatus.approved ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  {note.isActive ? (
                    <>
                      <Eye className="w-3 h-3 mr-1" />
                      Active
                    </>
                  ) : (
                    <>
                      <EyeOff className="w-3 h-3 mr-1" />
                      Inactive
                    </>
                  )}
                </Badge>
              </button>
              <div className="ml-auto flex gap-1.5 flex-wrap">
                {note.approvalStatus === NoteApprovalStatus.rejected && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8 px-3 text-xs gap-1 text-blue-600 border-blue-300 hover:bg-blue-50 hover:text-blue-700 dark:text-blue-400 dark:border-blue-700"
                    onClick={() => onResubmit(note)}
                    disabled={resubmittingId === note.id}
                    data-ocid={`mobile-resubmit-${note.id}`}
                  >
                    {resubmittingId === note.id ? (
                      <Loader2 className="w-3 h-3 animate-spin" />
                    ) : (
                      <RefreshCw className="w-3 h-3" />
                    )}
                    Resubmit
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 px-3 text-xs"
                  onClick={() => onEdit(note)}
                  data-ocid={`mobile-edit-${note.id}`}
                >
                  <Edit2 className="w-3.5 h-3.5 mr-1" /> Edit
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 px-2 text-destructive border-destructive/30 hover:bg-destructive/10"
                  onClick={() => onDelete(note)}
                  data-ocid={`mobile-delete-${note.id}`}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Notes Table (old — approved only, kept for earnings breakdown) ───────────

function NotesTable({
  notes,
  onEdit,
  onDelete,
  onToggle,
  onFeature,
}: {
  notes: NotePublic[];
  onEdit: (note: NotePublic) => void;
  onDelete: (note: NotePublic) => void;
  onToggle: (note: NotePublic) => void;
  onFeature: (note: NotePublic) => void;
}) {
  return (
    <MyNotesTable
      notes={notes}
      onEdit={onEdit}
      onDelete={onDelete}
      onToggle={onToggle}
      onFeature={onFeature}
      onResubmit={() => {}}
      resubmittingId={null}
    />
  );
}

// ─── Earnings Breakdown ───────────────────────────────────────────────────────

function EarningsBreakdown({ notes }: { notes: NotePublic[] }) {
  const topNotes = [...notes]
    .filter((n) => Number(n.salesCount) > 0)
    .sort(
      (a, b) =>
        Number(b.price) * Number(b.salesCount) -
        Number(a.price) * Number(a.salesCount),
    )
    .slice(0, 5);
  if (topNotes.length === 0) return null;

  return (
    <div className="bg-card border border-border rounded-xl shadow-subtle overflow-hidden">
      <div className="px-5 py-4 border-b border-border/60 bg-muted/20">
        <h3 className="font-display font-semibold text-foreground flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-accent" />
          Top Earning Notes
        </h3>
      </div>
      <div className="divide-y divide-border/60">
        {topNotes.map((note, idx) => {
          const revenue = Number(note.price) * Number(note.salesCount);
          const maxRevenue =
            Number(topNotes[0].price) * Number(topNotes[0].salesCount);
          const pct = maxRevenue > 0 ? (revenue / maxRevenue) * 100 : 0;
          return (
            <div
              key={note.id.toString()}
              className="px-5 py-3 flex items-center gap-4"
              data-ocid={`earning-row-${note.id}`}
            >
              <span className="text-xs font-bold text-muted-foreground w-5 shrink-0">
                #{idx + 1}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {note.title}
                </p>
                <div className="mt-1 h-1.5 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-secondary to-primary rounded-full transition-smooth"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="text-sm font-mono font-bold text-secondary">
                  ₹{revenue}
                </p>
                <p className="text-xs text-muted-foreground">
                  {Number(note.salesCount)} sold
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Receipt Generator ────────────────────────────────────────────────────────

function generateReceiptHTML(
  txId: string,
  sellerName: string,
  date: string,
  amount: number,
  description: string,
): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Receipt – Notes4study</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Segoe UI', Arial, sans-serif; background: #f4f6fb; display: flex; justify-content: center; align-items: flex-start; padding: 40px 16px; min-height: 100vh; }
    .receipt { background: #fff; max-width: 560px; width: 100%; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.12); }
    .header { background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%); color: #fff; padding: 32px 32px 24px; text-align: center; }
    .logo { font-size: 26px; font-weight: 800; letter-spacing: -0.5px; }
    .logo span { opacity: 0.75; }
    .receipt-title { font-size: 13px; text-transform: uppercase; letter-spacing: 2px; margin-top: 8px; opacity: 0.85; }
    .badge { display: inline-block; margin-top: 14px; background: rgba(255,255,255,0.18); border: 1px solid rgba(255,255,255,0.3); border-radius: 20px; padding: 4px 16px; font-size: 12px; }
    .body { padding: 28px 32px; }
    table { width: 100%; border-collapse: collapse; }
    tr { border-bottom: 1px solid #f0f0f4; }
    tr:last-child { border-bottom: none; }
    td { padding: 13px 0; font-size: 14px; color: #374151; vertical-align: top; }
    td:first-child { color: #6b7280; font-weight: 500; width: 40%; }
    td:last-child { font-weight: 600; color: #111827; text-align: right; }
    .amount-row td:last-child { color: #16a34a; font-size: 20px; }
    .divider { border: none; border-top: 2px dashed #e5e7eb; margin: 20px 0; }
    .footer { background: #f9fafb; border-top: 1px solid #e5e7eb; padding: 18px 32px; text-align: center; color: #9ca3af; font-size: 12px; line-height: 1.6; }
  </style>
</head>
<body>
  <div class="receipt">
    <div class="header">
      <div class="logo">Notes<span>4study</span></div>
      <div class="receipt-title">Seller Payout Receipt</div>
      <div class="badge">✓ Verified Transaction</div>
    </div>
    <div class="body">
      <table>
        <tr><td>Transaction ID</td><td>#${txId}</td></tr>
        <tr><td>Seller Name</td><td>${sellerName}</td></tr>
        <tr><td>Date</td><td>${date}</td></tr>
        <tr><td>Description</td><td>${description}</td></tr>
        <tr class="amount-row"><td>Amount Earned</td><td>₹${amount.toFixed(2)}</td></tr>
      </table>
      <hr class="divider" />
    </div>
    <div class="footer">
      This is a computer-generated receipt from Notes4study.<br />
      For support, contact: notes4study02@gmail.com
    </div>
  </div>
</body>
</html>`;
}

function downloadReceipt(
  txId: string,
  sellerName: string,
  date: string,
  amount: number,
  description: string,
): void {
  const html = generateReceiptHTML(txId, sellerName, date, amount, description);
  const blob = new Blob([html], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `receipt-${txId}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// ─── Payout History ────────────────────────────────────────────────────────────

function PayoutHistory({ sellerName }: { sellerName: string }) {
  const { actor } = useBackend();
  const { data: transactions, isLoading } = useQuery({
    queryKey: ["earning-transactions"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getEarningTransactions();
    },
    enabled: !!actor,
  });

  const formatDate = (timestamp: bigint) => {
    const ms = Number(timestamp) / 1_000_000;
    return new Date(ms).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="bg-card border border-border rounded-xl shadow-subtle overflow-hidden">
      <div className="px-5 py-4 border-b border-border/60 bg-muted/20 flex items-center justify-between">
        <h3 className="font-display font-semibold text-foreground flex items-center gap-2">
          <Receipt className="w-4 h-4 text-primary" />
          Payout History
        </h3>
        {transactions && transactions.length > 0 && (
          <span className="text-xs text-muted-foreground bg-muted rounded-full px-2.5 py-0.5">
            {transactions.length} transaction
            {transactions.length !== 1 ? "s" : ""}
          </span>
        )}
      </div>
      {isLoading ? (
        <div className="p-5 space-y-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex gap-4 items-center">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-4 flex-1" />
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-8 w-28" />
            </div>
          ))}
        </div>
      ) : !transactions || transactions.length === 0 ? (
        <div className="px-5 py-10 text-center" data-ocid="payout-empty-state">
          <Receipt className="w-10 h-10 text-muted-foreground/40 mx-auto mb-3" />
          <p className="text-sm font-medium text-muted-foreground">
            No payout transactions yet
          </p>
          <p className="text-xs text-muted-foreground/70 mt-1">
            Earnings from note sales will appear here.
          </p>
        </div>
      ) : (
        <>
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/40 border-b border-border">
                  <th className="text-left px-5 py-3 font-semibold text-muted-foreground">
                    Date
                  </th>
                  <th className="text-left px-5 py-3 font-semibold text-muted-foreground">
                    Description
                  </th>
                  <th className="text-right px-5 py-3 font-semibold text-muted-foreground">
                    Amount (₹)
                  </th>
                  <th className="text-center px-5 py-3 font-semibold text-muted-foreground">
                    Receipt
                  </th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((tx, idx) => {
                  const txIdStr = tx.id.toString();
                  const date = formatDate(tx.timestamp);
                  const amount = Number(tx.amount);
                  return (
                    <tr
                      key={txIdStr}
                      className={`border-b border-border/60 transition-colors hover:bg-muted/30 ${idx % 2 !== 0 ? "bg-muted/10" : ""}`}
                      data-ocid={`payout-row-${txIdStr}`}
                    >
                      <td className="px-5 py-3 text-muted-foreground text-xs">
                        {date}
                      </td>
                      <td className="px-5 py-3 text-foreground max-w-[260px]">
                        <span className="line-clamp-1">{tx.description}</span>
                      </td>
                      <td className="px-5 py-3 text-right font-mono font-semibold text-secondary">
                        ₹{amount.toFixed(2)}
                      </td>
                      <td className="px-5 py-3 text-center">
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-8 px-3 text-xs gap-1.5 hover:bg-primary/5 hover:border-primary/40 hover:text-primary"
                          onClick={() =>
                            downloadReceipt(
                              txIdStr,
                              sellerName,
                              date,
                              amount,
                              tx.description,
                            )
                          }
                          data-ocid={`download-receipt-${txIdStr}`}
                          aria-label={`Download receipt for transaction ${txIdStr}`}
                        >
                          <Download className="w-3 h-3" />
                          Download
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="md:hidden divide-y divide-border/60">
            {transactions.map((tx) => {
              const txIdStr = tx.id.toString();
              const date = formatDate(tx.timestamp);
              const amount = Number(tx.amount);
              return (
                <div
                  key={txIdStr}
                  className="p-4 space-y-2"
                  data-ocid={`payout-card-mobile-${txIdStr}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground line-clamp-1">
                        {tx.description}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {date}
                      </p>
                    </div>
                    <span className="font-mono font-bold text-secondary shrink-0">
                      ₹{amount.toFixed(2)}
                    </span>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8 px-3 text-xs gap-1.5 w-full"
                    onClick={() =>
                      downloadReceipt(
                        txIdStr,
                        sellerName,
                        date,
                        amount,
                        tx.description,
                      )
                    }
                    data-ocid={`mobile-download-receipt-${txIdStr}`}
                  >
                    <Download className="w-3 h-3" />
                    Download Receipt
                  </Button>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

// ─── Dashboard Stats Skeleton ─────────────────────────────────────────────────

function DashboardStatsSkeleton() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className="bg-card border border-border rounded-xl p-5 shadow-subtle flex items-start gap-4"
        >
          <Skeleton className="w-10 h-10 rounded-lg shrink-0" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-7 w-16" />
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Dispute Status Helpers ───────────────────────────────────────────────────

const DISPUTE_STATUS_LABELS: Record<string, string> = {
  open: "Open",
  responded: "Responded",
  adminReview: "Admin Review",
  resolvedRefunded: "Resolved — Refunded",
  resolvedRejected: "Resolved — Rejected",
  approved: "Resolved — Refunded",
  rejected: "Resolved — Rejected",
};

function getDisputeStatusLabel(status: string): string {
  return DISPUTE_STATUS_LABELS[status] ?? status;
}

function DisputeStatusBadge({ status }: { status: string }) {
  const label = getDisputeStatusLabel(status);
  if (
    status === "resolvedRefunded" ||
    status === "approved" ||
    status === "resolved"
  ) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-900/30 dark:border-emerald-700 dark:text-emerald-400">
        <CheckCircle className="w-3 h-3" />
        {label}
      </span>
    );
  }
  if (status === "resolvedRejected" || status === "rejected") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-700 dark:bg-red-900/30 dark:border-red-700 dark:text-red-400">
        <XCircle className="w-3 h-3" />
        {label}
      </span>
    );
  }
  if (status === "adminReview") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-purple-200 bg-purple-50 px-2.5 py-0.5 text-xs font-semibold text-purple-700 dark:bg-purple-900/30 dark:border-purple-700 dark:text-purple-400">
        <Scale className="w-3 h-3" />
        {label}
      </span>
    );
  }
  if (status === "responded") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700 dark:bg-blue-900/30 dark:border-blue-700 dark:text-blue-400">
        <MessageSquare className="w-3 h-3" />
        {label}
      </span>
    );
  }
  // open / default
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700 dark:bg-amber-900/30 dark:border-amber-700 dark:text-amber-400">
      <AlertCircle className="w-3 h-3" />
      {label}
    </span>
  );
}

const DISPUTE_REASON_LABELS: Record<string, string> = {
  plagiarized: "Plagiarism / Copied",
  notAsDescribed: "Not As Described",
  poorQuality: "Poor Quality",
  technicalIssues: "Technical Issues",
  other: "Other",
};

// ─── Dispute History Tab ──────────────────────────────────────────────────────

const DISPUTE_PAGE_SIZE = 10;
type DisputeFilter = "all" | "open" | "resolved";

function DisputeHistoryTab() {
  const { actor } = useBackend();
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState<DisputeFilter>("all");
  const [expandedId, setExpandedId] = useState<bigint | null>(null);

  const offset = (page - 1) * DISPUTE_PAGE_SIZE;

  const { data, isLoading } = useQuery({
    queryKey: ["disputes-against-me", page],
    queryFn: async () => {
      if (!actor) return { items: [], total: BigInt(0), hasMore: false };
      return actor.getDisputesAgainstMe(
        BigInt(offset),
        BigInt(DISPUTE_PAGE_SIZE),
      );
    },
    enabled: !!actor,
  });

  const allItems = data?.items ?? [];
  const total = Number(data?.total ?? 0);
  const totalPages = Math.ceil(total / DISPUTE_PAGE_SIZE);

  const filteredItems = allItems.filter((d) => {
    if (filter === "all") return true;
    const s = String(d.status);
    if (filter === "open")
      return s === "open" || s === "responded" || s === "adminReview";
    return (
      s === "resolved" ||
      s === "resolvedRefunded" ||
      s === "resolvedRejected" ||
      s === "approved" ||
      s === "rejected"
    );
  });

  return (
    <div className="space-y-5" data-ocid="dispute-history-tab">
      {/* Filter bar */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-xs text-muted-foreground font-medium">
          Filter:
        </span>
        {(["all", "open", "resolved"] as DisputeFilter[]).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => {
              setFilter(f);
              setPage(1);
            }}
            className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-colors ${
              filter === f
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card border-border text-muted-foreground hover:text-foreground hover:border-border/80"
            }`}
            data-ocid={`dispute-filter-${f}`}
          >
            {f === "all" ? "All Disputes" : f === "open" ? "Open" : "Resolved"}
          </button>
        ))}
        {total > 0 && (
          <span className="ml-auto text-xs text-muted-foreground">
            {total} dispute{total !== 1 ? "s" : ""} total
          </span>
        )}
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="rounded-xl border border-border bg-card p-4 space-y-2"
            >
              <Skeleton className="h-4 w-48" />
              <Skeleton className="h-3 w-32" />
              <div className="flex gap-2 mt-1">
                <Skeleton className="h-6 w-20 rounded-full" />
                <Skeleton className="h-6 w-16 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      ) : filteredItems.length === 0 ? (
        <div
          className="rounded-xl border border-border bg-card py-14 text-center"
          data-ocid="disputes-empty-state"
        >
          <Scale className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
          <p className="text-sm font-semibold text-muted-foreground">
            {filter === "all"
              ? "No disputes filed against you"
              : filter === "open"
                ? "No open disputes"
                : "No resolved disputes"}
          </p>
          <p className="text-xs text-muted-foreground/60 mt-1">
            Buyer disputes for your notes will appear here when filed.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredItems.map((dispute) => {
            const isExpanded = expandedId === dispute.id;
            const statusStr = String(dispute.status);
            const isResolved =
              statusStr === "resolved" ||
              statusStr === "resolvedRefunded" ||
              statusStr === "resolvedRejected" ||
              statusStr === "approved" ||
              statusStr === "rejected";

            return (
              <motion.div
                key={dispute.id.toString()}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className={`rounded-xl border bg-card overflow-hidden transition-colors ${
                  isResolved
                    ? "border-border/60"
                    : "border-amber-200/60 dark:border-amber-700/40"
                }`}
                data-ocid={`dispute-card-${dispute.id}`}
              >
                {/* Card header — always visible */}
                <button
                  type="button"
                  className="w-full px-5 py-4 text-left hover:bg-muted/30 transition-colors"
                  onClick={() => setExpandedId(isExpanded ? null : dispute.id)}
                  aria-expanded={isExpanded}
                  data-ocid={`dispute-expand-${dispute.id}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1.5">
                        <p className="text-sm font-semibold text-foreground">
                          Dispute #{dispute.id.toString()}
                        </p>
                        <DisputeStatusBadge status={statusStr} />
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-1 mb-1.5">
                        Reason:{" "}
                        <span className="text-foreground font-medium">
                          {DISPUTE_REASON_LABELS[String(dispute.reason)] ??
                            String(dispute.reason)}
                        </span>
                      </p>
                      {dispute.description && (
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          "{dispute.description}"
                        </p>
                      )}
                    </div>
                    <div className="shrink-0 text-right space-y-1">
                      <p className="text-xs text-muted-foreground">
                        Note #{dispute.noteId.toString()}
                      </p>
                      <ChevronDown
                        className={`w-4 h-4 text-muted-foreground ml-auto transition-transform ${isExpanded ? "rotate-180" : ""}`}
                      />
                    </div>
                  </div>
                </button>

                {/* Expanded timeline */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-2 border-t border-border/60 bg-muted/10">
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
                          Dispute Timeline
                        </p>
                        <DisputeTimeline dispute={dispute} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      )}

      {totalPages > 1 && (
        <PaginationControls
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
          className="mt-4"
        />
      )}
    </div>
  );
}

// ─── AI Score cell (per-note lazy fetch) ─────────────────────────────────────

function NoteAiScore({ noteId }: { noteId: bigint }) {
  const { actor } = useBackend();
  const { data: result } = useQuery({
    queryKey: ["ai-verification", noteId.toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getAIVerificationResult(noteId);
    },
    enabled: !!actor,
    staleTime: 5 * 60_000,
  });
  if (!result) return null;
  return <AiVerificationBadge result={result} className="justify-center" />;
}

// ─── Upload Panel Tabs ────────────────────────────────────────────────────────

type UploadTab = "single" | "bulk";
type DashboardTab = "overview" | "my-notes" | "disputes";

// ─── Reputation Panel ─────────────────────────────────────────────────────────

function ReputationPanel({
  reputation,
}: { reputation: SellerReputationPublic }) {
  const hasWarning = reputation.hasWarning;
  return (
    <div
      className={`rounded-xl border px-5 py-4 flex items-start gap-4 ${
        hasWarning
          ? "border-red-200 bg-red-50/60 dark:border-red-800/40 dark:bg-red-900/10"
          : "border-border bg-muted/30"
      }`}
      data-ocid="seller-reputation-panel"
    >
      <div
        className={`p-2 rounded-lg shrink-0 ${hasWarning ? "bg-red-100 dark:bg-red-900/30" : "bg-muted"}`}
      >
        <Star
          className={`w-5 h-5 ${hasWarning ? "text-red-600 dark:text-red-400" : "text-muted-foreground"}`}
        />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 flex-wrap mb-1">
          <p className="font-semibold text-sm text-foreground">
            Seller Reputation
          </p>
          {hasWarning && (
            <span className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-700 dark:bg-red-900/30 dark:border-red-700 dark:text-red-400">
              <AlertTriangle className="w-3 h-3" />
              Reputation Warning
            </span>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <div className="flex items-center gap-1.5">
            <Star className="w-3.5 h-3.5 text-amber-500" />
            <span className="font-semibold text-foreground">
              {reputation.avgRating.toFixed(1)}
            </span>
            <span className="text-muted-foreground text-xs">
              avg rating ({Number(reputation.totalRatings)} reviews)
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <AlertCircle
              className={`w-3.5 h-3.5 ${Number(reputation.disputeCount) > 0 ? "text-red-500" : "text-muted-foreground"}`}
            />
            <span
              className={`font-semibold ${Number(reputation.disputeCount) > 0 ? "text-red-600 dark:text-red-400" : "text-foreground"}`}
            >
              {Number(reputation.disputeCount)}
            </span>
            <span className="text-muted-foreground text-xs">disputes</span>
          </div>
        </div>
        {hasWarning && (
          <p className="text-xs text-red-600 dark:text-red-400 mt-1.5">
            Your account has a low average rating and multiple disputes. Buyers
            may see a warning on your notes. Improve quality to restore
            reputation.
          </p>
        )}
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export function SellerDashboardPage() {
  const { actor, isLoading: actorLoading } = useBackend();
  const extActor = actor as BackendWithVerification | null;
  const { identity } = useInternetIdentity();
  const { isAuthenticated, isLoading: authLoading } = useAuthGuard();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [showUploadForm, setShowUploadForm] = useState(false);
  const [uploadTab, setUploadTab] = useState<UploadTab>("single");
  const [dashTab, setDashTab] = useState<DashboardTab>("overview");
  const [editingNote, setEditingNote] = useState<NotePublic | null>(null);
  const [deletingNote, setDeletingNote] = useState<NotePublic | null>(null);
  const [resubmittingId, setResubmittingId] = useState<bigint | null>(null);

  const { data: earnings, isLoading: earningsLoading } = useQuery({
    queryKey: ["earnings"],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getEarnings();
    },
    enabled: !!actor && !actorLoading && isAuthenticated,
  });

  const { data: sellerNotes, isLoading: notesLoading } = useQuery({
    queryKey: ["seller-notes"],
    queryFn: async () => {
      if (!actor || !identity) return [];
      return actor.getSellerNotes(identity.getPrincipal());
    },
    enabled: !!actor && !!identity && !actorLoading && isAuthenticated,
  });

  // All notes (including pending/rejected) via listMyNotes
  const { data: allMyNotes, isLoading: allNotesLoading } = useQuery({
    queryKey: ["my-notes-all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listMyNotes();
    },
    enabled: !!actor && !actorLoading && isAuthenticated,
  });

  // Verification status
  const { data: isVerified } = useQuery<boolean>({
    queryKey: ["seller-verification-status"],
    queryFn: async () => {
      if (!extActor || !identity) return false;
      return extActor.isSellerVerified(identity.getPrincipal());
    },
    enabled: !!extActor && !!identity && !actorLoading && isAuthenticated,
    staleTime: 60_000,
  });

  // Reputation
  const { data: reputation } = useQuery<SellerReputationPublic | undefined>({
    queryKey: ["seller-reputation"],
    queryFn: async () => {
      if (!actor || !identity) return undefined;
      return actor.getSellerReputation(identity.getPrincipal());
    },
    enabled: !!actor && !!identity && !actorLoading && isAuthenticated,
    staleTime: 30_000,
  });

  // Seller trust (trustScore + trustBadge)
  const { data: sellerTrust } = useQuery<SellerReputationPublic | null>({
    queryKey: ["seller-trust", identity?.getPrincipal().toText()],
    queryFn: async () => {
      if (!actor || !identity) return null;
      return actor.getSellerTrust(identity.getPrincipal());
    },
    enabled: !!actor && !!identity && !actorLoading && isAuthenticated,
    staleTime: 60_000,
  });

  const toggleActive = useMutation({
    mutationFn: async (note: NotePublic) => {
      if (!actor) throw new Error("No actor");
      return actor.updateNote({ id: note.id, isActive: !note.isActive });
    },
    onSuccess: (_, note) => {
      queryClient.invalidateQueries({ queryKey: ["seller-notes"] });
      queryClient.invalidateQueries({ queryKey: ["my-notes-all"] });
      toast.success(note.isActive ? "Note deactivated" : "Note activated");
    },
    onError: () => toast.error("Failed to update status"),
  });

  const featureNote = useMutation({
    mutationFn: async (note: NotePublic) => {
      if (!actor) throw new Error("No actor");
      const result = await actor.featureMyNote(note.id);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["seller-notes"] });
      queryClient.invalidateQueries({ queryKey: ["my-notes-all"] });
      toast.success(
        "Note featured! It will appear in the Featured section for 30 days.",
      );
    },
    onError: (err: Error) =>
      toast.error(err.message || "Failed to feature note"),
  });

  const handleResubmit = async (note: NotePublic) => {
    if (!actor) return;
    setResubmittingId(note.id);
    try {
      const result = await actor.resubmitNote(note.id);
      if (result.__kind__ === "ok") {
        queryClient.invalidateQueries({ queryKey: ["my-notes-all"] });
        queryClient.invalidateQueries({ queryKey: ["seller-notes"] });
        toast.success(`"${note.title}" has been resubmitted for admin review.`);
      } else {
        toast.error(result.err);
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Resubmit failed");
    } finally {
      setResubmittingId(null);
    }
  };

  const isPageLoading = authLoading || actorLoading;
  const isDataLoading = notesLoading || earningsLoading || allNotesLoading;
  const totalNotes = allMyNotes?.length ?? 0;
  const pendingNotes =
    allMyNotes?.filter(
      (n) => n.approvalStatus === NoteApprovalStatus.pending,
    ) ?? [];
  const rejectedNotes =
    allMyNotes?.filter(
      (n) => n.approvalStatus === NoteApprovalStatus.rejected,
    ) ?? [];
  const approvedNotes =
    allMyNotes?.filter(
      (n) => n.approvalStatus === NoteApprovalStatus.approved,
    ) ?? [];
  const activeNotes = approvedNotes.filter((n) => n.isActive).length;
  const totalSales = (sellerNotes ?? []).reduce(
    (s, n) => s + Number(n.salesCount),
    0,
  );
  const totalEarnings = Number(earnings ?? 0);

  if (!isAuthenticated && !authLoading) return null;

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <div className="bg-card border-b border-border px-4 md:px-6 py-5">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-display font-bold text-foreground flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-secondary" />
              Seller Dashboard
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              Manage your notes, track sales, and grow your earnings.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="outline"
              className="gap-2"
              onClick={() => {
                setShowUploadForm(true);
                setUploadTab("bulk");
              }}
              data-ocid="seller-bulk-upload-btn"
            >
              <Layers className="w-4 h-4" />
              Bulk Upload
            </Button>
            <Button
              className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2"
              onClick={() => {
                setShowUploadForm(true);
                setUploadTab("single");
              }}
              data-ocid="seller-upload-note-btn"
            >
              <Plus className="w-4 h-4" />
              Upload Note
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-6 py-6 space-y-8">
        {/* Pending count alert */}
        {!isPageLoading && !isDataLoading && pendingNotes.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 px-5 py-4 rounded-xl border border-amber-200 bg-amber-50/80 dark:border-amber-800/50 dark:bg-amber-900/10"
            data-ocid="pending-notes-alert"
          >
            <Clock className="w-5 h-5 text-amber-600 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-amber-800 dark:text-amber-300">
                {pendingNotes.length} note{pendingNotes.length !== 1 ? "s" : ""}{" "}
                pending admin approval
              </p>
              <p className="text-xs text-amber-700 dark:text-amber-400 mt-0.5">
                Your notes will appear in the marketplace once reviewed and
                approved.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setDashTab("my-notes")}
              className="text-xs font-medium text-blue-600 hover:underline shrink-0 dark:text-blue-400"
              data-ocid="view-pending-notes-link"
            >
              View notes →
            </button>
          </motion.div>
        )}

        {/* Rejected notes alert */}
        {!isPageLoading && !isDataLoading && rejectedNotes.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 px-5 py-4 rounded-xl border border-red-200 bg-red-50/80 dark:border-red-800/50 dark:bg-red-900/10"
            data-ocid="rejected-notes-alert"
          >
            <XCircle className="w-5 h-5 text-red-500 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-red-800 dark:text-red-300">
                {rejectedNotes.length} note
                {rejectedNotes.length !== 1 ? "s" : ""} rejected
              </p>
              <p className="text-xs text-red-700 dark:text-red-400 mt-0.5">
                Fix the issues mentioned in the rejection reason and resubmit.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setDashTab("my-notes")}
              className="text-xs font-medium text-blue-600 hover:underline shrink-0 dark:text-blue-400"
              data-ocid="view-rejected-notes-link"
            >
              View & Resubmit →
            </button>
          </motion.div>
        )}

        {/* Stats */}
        {isPageLoading || isDataLoading ? (
          <DashboardStatsSkeleton />
        ) : (
          <motion.div
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <StatCard
              icon={IndianRupee}
              label="Total Earnings"
              value={`₹${totalEarnings}`}
              colorClass="text-accent"
            />
            <StatCard
              icon={BookOpen}
              label="Notes Listed"
              value={totalNotes}
              colorClass="text-primary"
            />
            <StatCard
              icon={Eye}
              label="Active Listings"
              value={activeNotes}
              colorClass="text-secondary"
            />
            <StatCard
              icon={ShoppingCart}
              label="Total Sales"
              value={totalSales}
              colorClass="text-primary"
            />
            <StatCard
              icon={Star}
              label="Trust Score"
              value={
                sellerTrust ? `${Number(sellerTrust.trustScore)}/100` : "—"
              }
              colorClass="text-accent"
            />
          </motion.div>
        )}

        {/* Reputation */}
        {!isPageLoading && reputation && (
          <ReputationPanel reputation={reputation} />
        )}

        {/* Seller Trust Badge */}
        {!isPageLoading && sellerTrust && (
          <div
            className="rounded-xl border border-border bg-card px-5 py-4 flex items-center gap-4"
            data-ocid="seller-trust-badge-panel"
          >
            <div className="p-2 rounded-lg bg-primary/10 shrink-0">
              <Star className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 flex-wrap mb-1">
                <p className="font-semibold text-sm text-foreground">
                  Seller Trust Status
                </p>
                <SellerTrustBadge reputation={sellerTrust} />
              </div>
              <div className="flex items-center gap-4 text-xs text-muted-foreground flex-wrap">
                <span>
                  Trust score:{" "}
                  <span className="text-foreground font-semibold">
                    {Number(sellerTrust.trustScore)}/100
                  </span>
                </span>
                <span>{Number(sellerTrust.salesCount)} sales</span>
                <span>{Number(sellerTrust.disputeCount)} disputes</span>
                {sellerTrust.avgRating > 0 && (
                  <span className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-amber-500" />
                    {sellerTrust.avgRating.toFixed(1)} avg rating
                  </span>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Verification Status */}
        {!isPageLoading && (
          <div
            data-ocid="seller-verification-status"
            className={`rounded-xl border px-5 py-4 flex items-start gap-4 ${
              isVerified
                ? "border-blue-200 bg-blue-50/60 dark:border-blue-800/40 dark:bg-blue-900/10"
                : "border-border bg-muted/30"
            }`}
          >
            <div
              className={`p-2 rounded-lg shrink-0 ${isVerified ? "bg-blue-100 dark:bg-blue-900/30" : "bg-muted"}`}
            >
              <ShieldCheck
                className={`w-5 h-5 ${isVerified ? "text-blue-600 dark:text-blue-400" : "text-muted-foreground"}`}
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <p className="font-semibold text-sm text-foreground">
                  Verification Status
                </p>
                {isVerified ? (
                  <span className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-700 dark:bg-blue-900/30 dark:border-blue-700 dark:text-blue-400">
                    <CheckCircle className="w-3 h-3" />✓ Verified Seller
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full border border-border bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                    Not yet verified
                  </span>
                )}
              </div>
              <p className="text-xs text-muted-foreground">
                {isVerified
                  ? "Your account has been verified by the platform. A verified badge is shown on all your notes."
                  : "Verification is granted by the platform admin to trusted, high-quality sellers."}
              </p>
            </div>
          </div>
        )}

        {/* Upload Form Panel */}
        <AnimatePresence>
          {showUploadForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div
                className="bg-card border border-border rounded-xl shadow-card overflow-hidden"
                data-ocid="upload-form-panel"
              >
                <div className="px-5 py-4 bg-primary/5 border-b border-border/60 flex items-center justify-between">
                  <div className="flex items-center gap-1 bg-muted rounded-lg p-1">
                    <button
                      type="button"
                      className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${uploadTab === "single" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
                      onClick={() => setUploadTab("single")}
                      data-ocid="upload-tab-single"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      Single Note
                    </button>
                    <button
                      type="button"
                      className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${uploadTab === "bulk" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
                      onClick={() => setUploadTab("bulk")}
                      data-ocid="upload-tab-bulk"
                    >
                      <Layers className="w-3.5 h-3.5" />
                      Bulk Upload
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowUploadForm(false)}
                    className="p-1.5 rounded-lg hover:bg-muted transition-colors"
                    aria-label="Close upload form"
                  >
                    <X className="w-4 h-4 text-muted-foreground" />
                  </button>
                </div>
                <div className="p-5">
                  {uploadTab === "single" ? (
                    <UploadNoteForm
                      onSuccess={() => setShowUploadForm(false)}
                      onCancel={() => setShowUploadForm(false)}
                    />
                  ) : (
                    <BulkUploadForm
                      onSuccess={() => setShowUploadForm(false)}
                      onCancel={() => setShowUploadForm(false)}
                    />
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tab Switcher: Overview / My Notes */}
        <div>
          <div
            className="flex items-center gap-1 bg-muted rounded-lg p-1 w-fit mb-6 flex-wrap"
            data-ocid="dashboard-tabs"
          >
            <button
              type="button"
              className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-md transition-colors ${dashTab === "overview" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
              onClick={() => setDashTab("overview")}
              data-ocid="dash-tab-overview"
            >
              <BarChart2 className="w-3.5 h-3.5" />
              Overview
            </button>
            <button
              type="button"
              className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-md transition-colors ${dashTab === "my-notes" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
              onClick={() => setDashTab("my-notes")}
              data-ocid="dash-tab-my-notes"
            >
              <FileText className="w-3.5 h-3.5" />
              My Notes
              {totalNotes > 0 && (
                <span className="ml-1 bg-primary/15 text-primary text-xs font-bold rounded-full px-1.5 py-0.5">
                  {totalNotes}
                </span>
              )}
              {pendingNotes.length > 0 && (
                <span className="ml-1 bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 text-xs font-bold rounded-full px-1.5 py-0.5">
                  {pendingNotes.length} pending
                </span>
              )}
            </button>
            <button
              type="button"
              className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-md transition-colors ${dashTab === "disputes" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
              onClick={() => setDashTab("disputes")}
              data-ocid="dash-tab-disputes"
            >
              <Scale className="w-3.5 h-3.5" />
              Dispute History
            </button>
          </div>

          {dashTab === "overview" && (
            <div className="space-y-8">
              {/* Approved Notes Table */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-display font-semibold text-foreground flex items-center gap-2">
                    <FileText className="w-5 h-5 text-muted-foreground" />
                    Approved Notes
                    {approvedNotes.length > 0 && (
                      <span className="text-sm font-normal text-muted-foreground">
                        ({approvedNotes.length})
                      </span>
                    )}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setDashTab("my-notes")}
                    className="text-xs font-medium text-blue-600 hover:underline dark:text-blue-400"
                    data-ocid="view-all-notes-link"
                  >
                    View all notes →
                  </button>
                </div>
                {isPageLoading || isDataLoading ? (
                  <LoadingSkeleton variant="list" count={4} />
                ) : approvedNotes.length === 0 ? (
                  <EmptyState
                    variant="seller"
                    onAction={() => setShowUploadForm(true)}
                    data-ocid="seller-empty-state"
                  />
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="rounded-xl border border-border bg-card overflow-hidden shadow-subtle">
                      {/* AI badge legend */}
                      <div className="px-4 py-2 bg-muted/20 border-b border-border/60 flex items-center gap-2 text-xs text-muted-foreground">
                        <ShieldCheck className="w-3.5 h-3.5 text-primary/70 shrink-0" />
                        AI verification scores shown for checked notes
                      </div>
                      <NotesTable
                        notes={approvedNotes}
                        onEdit={setEditingNote}
                        onDelete={setDeletingNote}
                        onToggle={(note) => toggleActive.mutate(note)}
                        onFeature={(note) => featureNote.mutate(note)}
                      />
                      {/* AI scores per note */}
                      {approvedNotes.length > 0 && (
                        <div className="border-t border-border/60 px-4 py-3 space-y-1.5">
                          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                            AI Verification Results
                          </p>
                          <div className="flex flex-wrap gap-3">
                            {approvedNotes.map((note) => (
                              <div
                                key={note.id.toString()}
                                className="flex items-center gap-2 text-xs min-w-0"
                                data-ocid={`ai-score-row-${note.id}`}
                              >
                                <span className="text-muted-foreground truncate max-w-[120px]">
                                  {note.title}
                                </span>
                                <NoteAiScore noteId={note.id} />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Earnings Breakdown */}
              {(sellerNotes ?? []).length > 0 && (
                <div>
                  <Separator className="mb-6" />
                  <EarningsBreakdown notes={sellerNotes ?? []} />
                </div>
              )}

              {/* Earnings Trend Chart */}
              {isAuthenticated && !isPageLoading && (
                <div>
                  <Separator className="mb-6" />
                  <EarningsChart />
                </div>
              )}

              {/* Payout History */}
              {isAuthenticated && !isPageLoading && (
                <div>
                  <Separator className="mb-6" />
                  <PayoutHistory
                    sellerName={
                      identity
                        ? `${identity.getPrincipal().toText().slice(0, 12)}…`
                        : "Seller"
                    }
                  />
                </div>
              )}
            </div>
          )}

          {dashTab === "my-notes" && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-display font-semibold text-foreground flex items-center gap-2">
                  <FileText className="w-5 h-5 text-muted-foreground" />
                  All My Notes
                  {totalNotes > 0 && (
                    <span className="text-sm font-normal text-muted-foreground">
                      ({totalNotes})
                    </span>
                  )}
                </h2>
                {/* Status legend */}
                <div className="hidden sm:flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
                    Approved
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-amber-500 inline-block" />
                    Pending
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
                    Rejected
                  </span>
                </div>
              </div>
              {isPageLoading || isDataLoading ? (
                <LoadingSkeleton variant="list" count={4} />
              ) : !allMyNotes || allMyNotes.length === 0 ? (
                <EmptyState
                  variant="seller"
                  onAction={() => setShowUploadForm(true)}
                  data-ocid="my-notes-empty-state"
                />
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <MyNotesTable
                    notes={allMyNotes}
                    onEdit={setEditingNote}
                    onDelete={setDeletingNote}
                    onToggle={(note) => toggleActive.mutate(note)}
                    onFeature={(note) => featureNote.mutate(note)}
                    onResubmit={handleResubmit}
                    resubmittingId={resubmittingId}
                  />
                </motion.div>
              )}
            </div>
          )}

          {dashTab === "disputes" && (
            <div>
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-display font-semibold text-foreground flex items-center gap-2">
                  <Scale className="w-5 h-5 text-muted-foreground" />
                  Dispute History
                </h2>
                <p className="text-xs text-muted-foreground">
                  Full dispute timeline visible to both parties
                </p>
              </div>
              <DisputeHistoryTab />
            </div>
          )}
        </div>

        {/* Quick link */}
        <div className="text-center pb-4">
          <p className="text-sm text-muted-foreground">
            Looking to explore other notes?{" "}
            <button
              type="button"
              onClick={() => navigate({ to: "/marketplace" })}
              className="text-blue-600 hover:underline font-medium dark:text-blue-400"
            >
              Browse Marketplace →
            </button>
          </p>
        </div>
      </div>

      {editingNote && (
        <EditNoteModal
          note={editingNote}
          onClose={() => setEditingNote(null)}
        />
      )}
      {deletingNote && (
        <DeleteConfirmDialog
          note={deletingNote}
          onClose={() => setDeletingNote(null)}
        />
      )}
    </div>
  );
}
