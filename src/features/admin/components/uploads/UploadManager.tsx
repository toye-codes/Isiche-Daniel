"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  ChevronUp,
  CircleCheck,
  RotateCw,
  UploadCloud,
  X,
} from "lucide-react";
import { createLoopProduct } from "../../actions/create-loop-product";
import { createLoopUploadUrl } from "../../actions/create-loop-upload-url";
import { completeLoopUpload } from "../../actions/complete-loop-upload";
import { uploadLoopAudio } from "../../utils/upload-loop-audio";
import { saveLoopThumbnail } from "../../actions/save-loop-thumbnail";

export type LoopProductSubmission = {
  title: string;
  slug: string;
  description: string;
  bpm: number;
  musicalKey: string;
  audioFormat: string;
  prices: { currency: string; amount: string }[];
};

type UploadPhase =
  | "creating"
  | "signing"
  | "uploading"
  | "verifying"
  | "processing"
  | "failed"
  | "complete";
type UploadTask = {
  title: string;
  input: LoopProductSubmission;
  file: File;
  thumbnailFile?: File;
  thumbnailUploaded: boolean;
  productId?: string;
  uploaded: boolean;
  phase: UploadPhase;
  progress: number;
  message: string;
  error?: string;
};

type UploadManagerContextValue = {
  busy: boolean;
  startUpload: (
    input: LoopProductSubmission,
    file: File,
    productId?: string,
    thumbnailFile?: File,
  ) => boolean;
};

const UploadContext = createContext<UploadManagerContextValue | null>(null);

export function useAdminUploadManager() {
  const context = useContext(UploadContext);
  if (!context)
    throw new Error(
      "useAdminUploadManager must be used inside AdminUploadProvider.",
    );
  return context;
}

export function AdminUploadProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [task, setTask] = useState<UploadTask | null>(null);
  const taskRef = useRef<UploadTask | null>(null);
  const runningRef = useRef(false);

  const updateTask = useCallback((update: Partial<UploadTask>) => {
    const current = taskRef.current;
    if (!current) return;
    const next = { ...current, ...update };
    taskRef.current = next;
    setTask(next);
  }, []);

  const runTask = useCallback(async () => {
    if (runningRef.current || !taskRef.current) return;
    runningRef.current = true;
    try {
      let current = taskRef.current;
      if (!current.productId) {
        updateTask({
          phase: "creating",
          message: "Creating draft product…",
          progress: 0,
          error: undefined,
        });
        const { productId } = await createLoopProduct(current.input);
        updateTask({
          productId,
          phase: "signing",
          message: "Draft created. Preparing secure upload…",
        });
        router.refresh();
        current = taskRef.current!;
      }

      if (current.thumbnailFile && !current.thumbnailUploaded) {
        updateTask({ phase: "uploading", message: "Uploading product thumbnail…", error: undefined });
        await saveLoopThumbnail(current.productId!, current.thumbnailFile);
        updateTask({ thumbnailUploaded: true, message: "Thumbnail saved. Preparing original audio…" });
        current = taskRef.current!;
      }

      if (current.productId && !current.uploaded) {
        try {
          await completeLoopUpload(current.productId);
          updateTask({ uploaded: true, phase: "verifying", progress: 100, message: "Original audio is already in storage. Resuming preview processing…" });
          current = taskRef.current!;
        } catch {
          // No verified original is available yet; continue with the browser upload.
        }
      }

      if (!current.uploaded) {
        updateTask({
          phase: "signing",
          message: "Preparing secure upload…",
          progress: 0,
          error: undefined,
        });
        const credentials = await createLoopUploadUrl(current.productId!);
        updateTask({
          phase: "uploading",
          message: "Uploading audio…",
          progress: 0,
        });
        await uploadLoopAudio({
          file: current.file,
          path: credentials.path,
          token: credentials.token,
          onProgress: (progress) =>
            updateTask({ progress, message: `Uploading audio… ${progress}%` }),
        });
        updateTask({
          uploaded: true,
          phase: "verifying",
          message: "Verifying audio in storage…",
          progress: 100,
        });
        current = taskRef.current!;
      }

      updateTask({
        phase: "verifying",
        message: "Verifying audio in storage…",
        error: undefined,
      });
      await completeLoopUpload(current.productId!);
      updateTask({ phase: "processing", message: "Generating audio preview…", error: undefined });
      const response = await fetch("/api/admin/audio-preview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: current.productId }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Preview generation failed.");
      updateTask({
        phase: "complete",
        progress: 100,
        message: "Draft product, original audio, and preview are ready.",
      });
      router.refresh();
    } catch (error) {
      const hasDraft = Boolean(taskRef.current?.productId);
      updateTask({
        phase: "failed",
        message: hasDraft
          ? "Upload stopped. The draft product is preserved."
          : "Product creation failed. Correct the form and retry.",
        error:
          error instanceof Error
            ? error.message
            : "An unexpected upload error occurred.",
      });
    } finally {
      runningRef.current = false;
    }
  }, [router, updateTask]);

  const startUpload = useCallback(
    (input: LoopProductSubmission, file: File, productId?: string, thumbnailFile?: File) => {
      const existing = taskRef.current;
      if (
        runningRef.current ||
        (existing && !["complete", "failed"].includes(existing.phase))
      )
        return false;
      const next: UploadTask = {
        title: input.title,
        input,
        file,
        thumbnailFile,
        thumbnailUploaded: false,
        productId,
        uploaded: false,
        phase: "creating",
        progress: 0,
        message: "Starting upload…",
      };
      taskRef.current = next;
      setTask(next);
      void runTask();
      return true;
    },
    [runTask],
  );

  const retry = useCallback(() => {
    if (taskRef.current?.phase !== "failed") return;
    updateTask({ error: undefined });
    void runTask();
  }, [runTask, updateTask]);

  const dismiss = useCallback(() => {
    if (
      runningRef.current ||
      !taskRef.current ||
      !["failed", "complete"].includes(taskRef.current.phase)
    )
      return;
    taskRef.current = null;
    setTask(null);
  }, []);

  const value = {
    busy: Boolean(task && task.phase !== "complete"),
    startUpload,
  };
  return (
    <UploadContext.Provider value={value}>
      {children}
      <UploadManager task={task} onRetry={retry} onDismiss={dismiss} />
    </UploadContext.Provider>
  );
}

function UploadManager({
  task,
  onRetry,
  onDismiss,
}: {
  task: UploadTask | null;
  onRetry: () => void;
  onDismiss: () => void;
}) {
  const pathname = usePathname();
  const [minimized, setMinimized] = useState(false);
  if (!task || pathname === "/admin/login") return null;
  const active = !["failed", "complete"].includes(task.phase);
  return (
    <aside
      className={`admin-upload-panel${minimized ? " is-minimized" : ""}`}
      aria-label="Product upload status"
      aria-live="polite">
      <div className="admin-upload-heading">
        <span className="admin-upload-icon">
          {task.phase === "complete" ? (
            <CircleCheck size={18} />
          ) : (
            <UploadCloud size={18} />
          )}
        </span>
        <div className="admin-upload-heading-copy">
          <strong>
            {task.phase === "complete"
              ? "Upload complete"
              : task.phase === "failed"
                ? "Upload needs attention"
                : "Upload in progress"}
          </strong>
          <small>
            {task.title}
            {active && task.phase !== "processing" ? ` · ${task.progress}%` : ""}
          </small>
        </div>
        <button
          type="button"
          className="admin-upload-control"
          onClick={() => setMinimized((value) => !value)}
          aria-label={
            minimized ? "Expand upload panel" : "Minimize upload panel"
          }
          aria-expanded={!minimized}>
          {minimized ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
      </div>
      {!minimized && (
        <div className="admin-upload-body">
          <div className="admin-upload-status">
            <span>{task.message}</span>
            {active && <strong>{task.progress}%</strong>}
          </div>
          {active && task.phase !== "processing" && (
            <div
              className="admin-upload-progress"
              role="progressbar"
              aria-label="Audio upload progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={task.progress}>
              <span style={{ width: `${task.progress}%` }} />
            </div>
          )}
          {task.phase === "failed" && (
            <>
              <p className="admin-upload-error">{task.error}</p>
              <div className="admin-upload-actions">
                <button
                  type="button"
                  className="admin-secondary-button"
                  onClick={onRetry}>
                  <RotateCw size={14} /> Retry upload
                </button>
                <button
                  type="button"
                  className="admin-upload-dismiss"
                  onClick={onDismiss}>
                  {task.productId ? "Keep draft and dismiss" : "Dismiss task"}
                </button>
              </div>
            </>
          )}
          {task.phase === "complete" && (
            <div className="admin-upload-actions">
              <span className="admin-status-published">Saved as draft</span>
              <button
                type="button"
                className="admin-upload-dismiss"
                onClick={onDismiss}>
                <X size={14} /> Dismiss
              </button>
            </div>
          )}
        </div>
      )}
    </aside>
  );
}
