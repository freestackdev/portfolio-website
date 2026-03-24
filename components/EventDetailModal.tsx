'use client';

import { Event } from '@/lib/types';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Badge } from './ui/badge';
import { Calendar, MapPin, User } from 'lucide-react';
import { EventPhotoFrame } from './EventPhotoFrame';

interface EventDetailModalProps {
  event: Event | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function EventDetailModal({ event, open, onOpenChange }: EventDetailModalProps) {
  if (!event) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold pr-8">{event.title}</DialogTitle>
          <DialogDescription className="sr-only">
            Event details for {event.title}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <EventPhotoFrame
            src={event.imageUrl}
            alt={event.title}
            variant="modal"
            className="rounded-xl border border-border/60 shadow-sm"
          />

          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>{event.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>{event.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span className="font-medium text-foreground">{event.role}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {event.tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>

          <div className="prose prose-slate max-w-none">
            <h3 className="text-xl font-semibold mb-3">About This Event</h3>
            <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
              {event.detailedDescription}
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 via-slate-50 to-white p-6 rounded-lg border">
            <h4 className="font-semibold mb-2">My Role</h4>
            <p className="text-sm text-muted-foreground">
              {event.role === 'Speaker' && 'Delivered a presentation sharing insights and technical expertise with attendees.'}
              {event.role === 'Workshop Facilitator' && 'Led hands-on workshop sessions, guiding participants through practical exercises and real-world implementations.'}
              {event.role === 'Technical Presenter' && 'Presented technical architecture, implementation details, and demonstrated system capabilities.'}
              {event.role === 'Organizer' && 'Coordinated event planning, facilitated sessions, and ensured successful execution of the program.'}
              {event.role === 'Panelist' && 'Participated in panel discussions, sharing perspectives and engaging in dialogue with other experts.'}
              {event.role === 'Attendee' && 'Participated in sessions, networked with professionals, and gained insights from various presentations and workshops.'}
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
