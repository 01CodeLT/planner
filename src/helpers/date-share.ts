import { createEvent } from 'ics';
import { DateTime } from 'luxon';
import { FileOpener, FileOpenerOptions } from '@capacitor-community/file-opener';

export class DateShare {
    static async share(event: any) {
        // Share ics file
        try {
            // Create
            const ics = this.ics(event);

            // Download
            const anchor = document.createElement('a');
            anchor.href = ics;
            anchor.download = 'Planner Event';

            document.body.appendChild(anchor);
            anchor.click();
            document.body.removeChild(anchor);

            URL.revokeObjectURL(ics);
        } catch(error) {
            console.log(error);
            return false;
        }
    }

    static ics(event: any) {
        const date = DateTime.fromSeconds(event.dt.seconds);
        const ics = createEvent({
            start: [
                parseInt(date.toFormat('yyyy')), parseInt(date.toFormat('L')), parseInt(date.toFormat('d')), 
                parseInt(date.toFormat('H')), parseInt(date.toFormat('M'))
            ],
            startInputType: 'utc',
            duration: { hours: 1, minutes: 0 },
            title: event.title,
            description: ''
        });
        return URL.createObjectURL(new Blob([ics.value], { type: 'text/calendar' }));
    }
}