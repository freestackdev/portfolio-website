'use client';

import { useState } from 'react';
import { Event, EventType } from '@/lib/types';
import { events } from '@/lib/events-data';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Calendar, MapPin, Sparkles } from 'lucide-react';
import { EventDetailModal } from '../EventDetailModal';
import { EventPhotoFrame } from '../EventPhotoFrame';

export function EventsSection() {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<EventType | null>(null);

  const allTags = Array.from(
    new Set(events.flatMap((event) => event.tags))
  ).sort();

  const filteredEvents = selectedFilter
    ? events.filter((event) => event.tags.includes(selectedFilter))
    : events;

  const handleEventClick = (event: Event) => {
    setSelectedEvent(event);
    setModalOpen(true);
  };

  return (
    <section id="events" className="py-20 bg-gradient-to-b from-white to-slate-50/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full mb-4">
            <Sparkles className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-700">Speaking & Engagement</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Events, Talks & Field Engagements
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Sharing knowledge and building connections through conferences, workshops, and field research
            across the Asia-Pacific region and beyond.
          </p>
        </div>

        <div className="mb-8">
          <div className="flex flex-wrap gap-2 justify-center">
            <Button
              variant={selectedFilter === null ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedFilter(null)}
              className="rounded-full"
            >
              All Events
            </Button>
            {allTags.map((tag) => (
              <Button
                key={tag}
                variant={selectedFilter === tag ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedFilter(tag as EventType)}
                className="rounded-full"
              >
                {tag}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => (
            <Card
              key={event.id}
              className="group cursor-pointer overflow-hidden border-2 hover:border-primary transition-all duration-300 hover:shadow-xl"
              onClick={() => handleEventClick(event)}
            >
              <EventPhotoFrame
                src={event.imageUrl}
                alt={event.title}
                variant="card"
                className="rounded-t-lg border-b border-border/40"
                overlay={
                  event.featured ? (
                    <div className="absolute top-3 right-3 flex justify-end">
                      <Badge className="bg-primary/90 backdrop-blur pointer-events-none shadow-sm">
                        Featured
                      </Badge>
                    </div>
                  ) : undefined
                }
              />

              <CardHeader>
                <CardTitle className="text-xl group-hover:text-primary transition-colors line-clamp-2">
                  {event.title}
                </CardTitle>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{event.date}</span>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {event.shortDescription}
                </p>

                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="text-xs">
                    {event.role}
                  </Badge>
                  <span className="text-sm text-primary font-medium group-hover:underline">
                    View Details →
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No events found for this category.</p>
          </div>
        )}
      </div>

      <EventDetailModal
        event={selectedEvent}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </section>
  );
}
