import { useState } from 'react';
import { OTPInput } from './OTPInput';

export interface MFACHallengeDialogProps {
  open: boolean;
  onClose: () => void;
  challengeToken: string;
  onVerify: (code: string, challengeToken: string) => void;
  error?: string;
  onVerifySubmit?: () => void;
}

export const MFACHallengeDialog = ({
  open,
  onClose,
  challengeToken,
  onVerify,
  error,
}: MFACHallengeDialogProps) => {
  const [code, setCode] = useState('');

  if (!open) return null;

  const handleVerifySubmit = (value: string) => {
    setCode(value);
    onVerify(value, challengeToken);
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-gray-900/95 border border-gray-600/50 rounded-xl p-6 w-full max-w-md mx-auto
                   shadow-xl transition-all duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-bold mb-4 text-white">MFA Verification</h2>
        <p className="text-gray-300 mb-4">Enter the 6-digit code from your authenticator app</p>

        {error && (
          <div className="bg-red-500/20 border border-red-500 rounded-md p-3 mb-4">
            <p className="text-red-300 text-sm">{error}</p>
          </div>
        )}

        <div className="space-y-4">
          <OTPInput
            code={code}
            onChange={setCode}
            onComplete={handleVerifySubmit}
          />

          <button
            className="w-full bg-gray-800/50 text-white hover:bg-gray-700/50
                        font-medium py-2 rounded-lg transition-colors"
            onClick={onClose}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};