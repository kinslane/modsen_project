import { FormEvent, useMemo, useState } from 'react';
import { CalendarEvent } from '@/common/types';
import { Input } from '@/components/common/Input';
import { Button } from '@/components/common/Button';
import { ColorPicker } from '@/components/eventForm/ColorPicker';
import { EventSearch } from '@/components/eventSearch/EventSearch';
import { dateRegExp, durationRegExp, validateEventPlace, validateEventTitle } from '@/utils/validators';
import styles from '@/components/eventForm/styles/event-form.module.scss';
import placeIcon from '@/assets/icons/place.svg';
import dateIcon from '@/assets/icons/date.svg';
import notesIcon from '@/assets/icons/notes.svg';
import timeIcon from '@/assets/icons/time.svg';
import colorDotIcon from '@/assets/icons/color-dot.svg';
import expandMoreIcon from '@/assets/icons/expand-more.svg';

const makeId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `evt-${Date.now()}-${Math.random().toString(16).slice(2)}`;

interface Props {
  initial?: CalendarEvent | null;
  date: string;
  presetDuration?: string;
  onSave: (value: CalendarEvent) => void;
  onDelete?: (id: string) => void;
}

export const EventForm = ({ initial, date, presetDuration, onSave, onDelete }: Props) => {
  const [title, setTitle] = useState(initial?.title ?? '');
  const [place, setPlace] = useState(initial?.place ?? '');
  const [eventDate, setEventDate] = useState(initial?.date ?? date);
  const [duration, setDuration] = useState(initial?.duration ?? presetDuration ?? '');
  const [description, setDescription] = useState(initial?.description ?? '');
  const [color, setColor] = useState(initial?.color ?? '#0d6efd');

  const maskDate = (value: string) =>
    value
      .replace(/[^\d]/g, '')
      .slice(0, 8)
      .replace(/^(\d{2})(\d)/, '$1.$2')
      .replace(/^(\d{2}\.\d{2})(\d)/, '$1.$2');

  const maskDuration = (value: string) => {
    const onlyDigits = value.replace(/[^\d]/g, '').slice(0, 8);
    const first = onlyDigits.slice(0, 4);
    const second = onlyDigits.slice(4, 8);
    const left = first.replace(/^(\d{2})(\d{1,2})$/, '$1:$2');
    const right = second ? second.replace(/^(\d{2})(\d{1,2})$/, '$1:$2') : '';
    return right ? `${left}-${right}` : left;
  };

  const isTitleOk = validateEventTitle(title);
  const isPlaceOk = validateEventPlace(place);
  const isDateOk = dateRegExp.test(eventDate);
  const isDurationOk = durationRegExp.test(duration);
  const canSave = isTitleOk && (initial ? true : isPlaceOk && isDateOk && isDurationOk);

  const titleError = useMemo(() => (isTitleOk ? '' : 'Title is required, max 20 symbols'), [isTitleOk]);
  const placeError = useMemo(() => (initial || isPlaceOk ? '' : 'Place is required, max 20 symbols'), [initial, isPlaceOk]);
  const dateError = useMemo(() => (initial || isDateOk ? '' : 'Date format: ДД.ММ.ГГГГ'), [initial, isDateOk]);
  const durationError = useMemo(
    () => (initial || isDurationOk ? '' : 'Duration format: ЧЧ:ММ-ЧЧ:ММ'),
    [initial, isDurationOk]
  );

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!canSave) return;
    onSave({
      id: initial?.id ?? makeId(),
      title: title.trim(),
      place: initial?.place ?? place.trim(),
      date: initial?.date ?? eventDate,
      duration: initial?.duration ?? duration,
      description,
      color,
      isFavorite: initial?.isFavorite ?? false
    });
  };

  return (
    <form onSubmit={onSubmit} className={styles.form}>
      <div className={styles.header}>
        <div className={styles.title}>Search Event...</div>
        <div className={styles.headerActions}>
          <img src={colorDotIcon} alt="" width={18} height={18} />
          <img src={expandMoreIcon} alt="" width={10} height={6} />
        </div>
      </div>
      <div className={styles.line} />

      <div className={styles.content}>
        <EventSearch value={title} onSelect={setTitle} />
        <Input value={title} onChange={(e) => setTitle(e.target.value)} error={titleError} />

        <div className={styles.row}>
          <span className={styles.rowIcon}>
            <img src={placeIcon} alt="" width={14} height={19} />
          </span>
          <Input
            value={place}
            onChange={(e) => setPlace(e.target.value)}
            placeholder="Add Place"
            disabled={Boolean(initial)}
            error={placeError}
          />
        </div>
        <div className={styles.line} />

        <div className={styles.row}>
          <span className={styles.rowIcon}>
            <img src={dateIcon} alt="" width={18} height={20} />
          </span>
          <Input
            value={eventDate}
            onChange={(e) => setEventDate(maskDate(e.target.value))}
            placeholder="Add Date"
            disabled={Boolean(initial)}
            error={dateError}
          />
        </div>
        <div className={styles.line} />

        <div className={styles.row}>
          <span className={styles.rowIcon}>
            <img src={timeIcon} alt="" width={20} height={20} />
          </span>
          <Input
            value={duration}
            onChange={(e) => setDuration(maskDuration(e.target.value))}
            placeholder="Add Time"
            disabled={Boolean(initial)}
            error={durationError}
          />
        </div>
        <div className={styles.line} />

        <div className={styles.row}>
          <span className={styles.rowIcon}>
            <img src={notesIcon} alt="" width={18} height={18} />
          </span>
          <Input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add Notes"
            disabled={Boolean(initial)}
          />
        </div>

        <ColorPicker value={color} onChange={setColor} disabled={Boolean(initial)} />
      </div>

      <div className={styles.actions}>
        <Button variant="pill" type="submit" disabled={!canSave}>
          Save
        </Button>
        {initial && onDelete ? (
          <Button
            variant="secondary"
            type="button"
            onClick={() => {
              if (window.confirm('Delete event?')) onDelete(initial.id);
            }}
          >
            Delete
          </Button>
        ) : null}
      </div>
    </form>
  );
};
