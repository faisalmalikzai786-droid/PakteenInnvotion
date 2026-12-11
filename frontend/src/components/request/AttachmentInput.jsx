import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { Paperclip, X } from 'lucide-react';
import { REQUEST_FILE_ACCEPT, REQUEST_LIMITS } from '../../data/serviceRequest';

function formatSize(bytes) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function AttachmentInput({ files, error, onAdd, onRemove }) {
  const { t } = useTranslation();
  const inputId = useId();

  return (
    <div>
      <label htmlFor={inputId} className="request-label">
        {t('serviceRequest.fields.attachments')}
      </label>
      <p className="mt-1 text-xs leading-relaxed text-body-text">{t('serviceRequest.attachmentsHelp')}</p>
      <div className="mt-2">
        <input
          id={inputId}
          className="sr-only"
          type="file"
          multiple
          accept={REQUEST_FILE_ACCEPT}
          onChange={(event) => {
            onAdd(event.target.files);
            event.target.value = '';
          }}
        />
        <label htmlFor={inputId} className="request-file-button">
          <Paperclip className="h-4 w-4" aria-hidden="true" />
          <span>{t('serviceRequest.chooseFiles')}</span>
        </label>
      </div>
      {files.length > 0 ? (
        <ul className="mt-3 space-y-2">
          {files.map((file) => (
            <li key={file.id} className="request-file-row">
              <span className="min-w-0 truncate text-sm text-heading">{file.name}</span>
              <span className="shrink-0 text-xs text-body-text">{formatSize(file.size)}</span>
              <button
                type="button"
                className="request-icon-button"
                aria-label={t('serviceRequest.removeFile', { name: file.name })}
                onClick={() => onRemove(file.id)}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      <p className="mt-2 text-xs text-body-text">
        {t('serviceRequest.fileLimits', {
          size: Math.round(REQUEST_LIMITS.maxFileBytes / (1024 * 1024)),
          count: REQUEST_LIMITS.maxFiles,
        })}
      </p>
      {error ? (
        <p className="request-error" role="alert">
          {t(error)}
        </p>
      ) : null}
    </div>
  );
}
