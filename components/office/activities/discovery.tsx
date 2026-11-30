'use client';
import { useTranslation } from '@/lib/office/locale';
import { SockMatch } from './sock-match';
import { GrowSomeday } from './grow-someday';
import { PipLetter } from './pip-letter';
interface Props {
  index: number;
  onReady: () => void;
  done: boolean;
}
export function Discovery({ index, ...props }: Props) {
  const { t } = useTranslation();
  switch (index) {
    case 0:
      return <SockMatch {...props} />;
    case 1:
      return <GrowSomeday {...props} />;
    case 2:
      return <PipLetter {...props} />;
    default:
      return null;
  }
}
