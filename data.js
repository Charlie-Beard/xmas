// Christmas break plan – data snapshot taken from Google Calendar.
// Google Calendar is the source of truth: change events there, then refresh this file.
//
// Slots: morning (before 12:00), lunch (12:00–14:00), afternoon (14:00–17:00), dinner (17:00 on).
// kind:
//   "family"  – something the family / kids are doing (shown prominently)
//   "away"    – kids looked after by someone else (shown prominently; `label` overrides the "Away" tag)
//   "routine" – other diary entries for grown-ups / the household (shown muted)
// flag: optional short call-to-action shown as a warning badge and listed in "Things to sort".
// slots: every slot the event overlaps; the first one gets the full card, later ones a "continues" marker.

window.XMAS = {
  syncedAt: "2026-12-15",
  calendarUrl: "https://calendar.google.com/calendar/r/week/2026/12/19",
  family: "Dom, Charlie, Jasper & Mina",
  breakStart: "2026-12-19",
  breakEnd: "2027-01-04",
  backToSchool: { date: "2027-01-05", label: "Back to school – Tuesday 5 January" },
  slots: [
    { id: "morning", label: "Morning", hint: "until 12:00" },
    { id: "lunch", label: "Lunch", hint: "12:00–14:00" },
    { id: "afternoon", label: "Afternoon", hint: "14:00–17:00" },
    { id: "dinner", label: "Dinner", hint: "from 17:00" }
  ],
  notes: [
    "Kids break up for Christmas on Saturday 19 December. Monday 4 January is an inset day (Thameside and Newbridge), so they go back on Tuesday 5 January.",
    "Charlie’s time off work is shown as a tag under each date: all of Mon 21 and Thu 24 Dec, Tue 22 Dec morning and Wed 23 Dec afternoon."
  ],
  days: [
    { date: "2026-12-19", tags: ["First day of the holidays"], events: [] },
    {
      date: "2026-12-20", tags: [],
      events: [
        {
          title: "Jasper swimming",
          who: "Jasper",
          start: "09:00", end: "09:30",
          kind: "family", flag: null,
          slots: ["morning"],
          link: "https://www.google.com/calendar/event?eid=aTB2djE2a3Vlb2Rsazh0c3M2MDFtaDg4ODhfMjAyNjEyMjBUMDkwMDAwWiBjaGFybGVzam9obmJlYXJkQG0&ctz=Europe/London"
        },
        {
          title: "Lunch at Debbie’s with Sylvie & Tom",
          who: "Dom, Charlie, Jasper & Mina",
          start: "11:00", end: "15:00",
          detail: "Caversham",
          kind: "family", flag: null,
          slots: ["morning", "lunch", "afternoon"],
          link: "https://www.google.com/calendar/event?eid=XzcwcGtjZDFuNzRvajJiOW44NG9qaWI5azcwcDQ2YjlwOG9xNDhiOWo2dDIzZWRobTYwb2pjaGkyNnMgY2hhcmxlc2pvaG5iZWFyZEBt&ctz=Europe/London"
        }
      ]
    },
    {
      date: "2026-12-21", tags: ["Charlie off work"],
      events: [
        {
          title: "Family swim – Park House Spa (private hire)",
          who: "Charlie, Dom, Jasper & Mina",
          start: "10:10", end: "12:30",
          detail: "Leave 10:10 · pool 10:30–11:30 (booked and paid) · home around 12:30. Honey End Lane, Reading.",
          kind: "family", flag: null,
          slots: ["morning", "lunch"],
          link: "https://www.google.com/calendar/event?eid=cDhtdHNldGFldHBnaW92ajdyNWIwbTRudGsgY2hhcmxlc2pvaG5iZWFyZEBt&ctz=Europe/London"
        },
        {
          title: "Santa’s quiet grotto at Squires",
          who: "Jasper & Mina",
          start: "13:45", end: "14:45",
          detail: "Grotto slot 14:20",
          kind: "family", flag: null,
          slots: ["lunch", "afternoon"],
          link: "https://www.google.com/calendar/event?eid=cDllc3RkNmhtcW9pZWZjZGR1dWdlMmtwc3MgY2hhcmxlc2pvaG5iZWFyZEBt&ctz=Europe/London"
        },
        {
          title: "Dom – therapy",
          start: "11:50", end: "13:15",
          detail: "Session 12:00–12:50, which overlaps the trip home from swimming",
          kind: "routine", flag: "Overlaps swim",
          slots: ["morning", "lunch"],
          link: "https://www.google.com/calendar/event?eid=aW5zNTNvbXA4OHVhczVkZnRucmplYTZsZmcgY2hhcmxlc2pvaG5iZWFyZEBt&ctz=Europe/London"
        }
      ]
    },
    {
      date: "2026-12-22", tags: ["Charlie off: morning"],
      events: [
        {
          title: "SEN soft play – Loddon on Rivermede",
          who: "Dom & Jasper",
          start: "08:30", end: "09:30",
          detail: "Not confirmed yet",
          kind: "family", flag: "Tentative",
          slots: ["morning"],
          link: "https://www.google.com/calendar/event?eid=OTBlZWJzMmJtbmNocGZqYm0xdGJnMWRpaDggY2hhcmxlc2pvaG5iZWFyZEBt&ctz=Europe/London"
        },
        {
          title: "Oxygen",
          who: "Charlie & Mina",
          start: "09:00", end: "10:30",
          kind: "family", flag: null,
          slots: ["morning"],
          link: "https://www.google.com/calendar/event?eid=b2c4NWlhZWZramRudGU5NDRucHNqbmZkaWMgY2hhcmxlc2pvaG5iZWFyZEBt&ctz=Europe/London"
        },
        { title: "Cleaners", start: "09:00", end: "10:00", kind: "routine", slots: ["morning"], link: "https://www.google.com/calendar/event?eid=c3VwM205a2FjbG1xaWMxaGxncDVpcmo0ZzRfMjAyNjEyMjJUMDkwMDAwWiBjaGFybGVzam9obmJlYXJkQG0&ctz=Europe/London" }
      ]
    },
    {
      date: "2026-12-23", tags: ["Charlie off: afternoon"],
      events: [
        {
          title: "Charlie looking after Jasper & Mina",
          who: "Charlie, Jasper & Mina",
          start: "13:00", end: "18:00",
          kind: "family", flag: null,
          slots: ["lunch", "afternoon", "dinner"],
          link: "https://www.google.com/calendar/event?eid=a3JodTRqcTlma2FucjRsczU0dGloNjhmZ3MgY2hhcmxlc2pvaG5iZWFyZEBt&ctz=Europe/London"
        },
        { title: "Dom, mum & Simona – Spill bar", start: "16:00", end: "18:00", kind: "routine", slots: ["afternoon", "dinner"], link: "https://www.google.com/calendar/event?eid=dTh0YjJoNTgzZWlqbTlvNXZiNDJ0dGY5dDQgY2hhcmxlc2pvaG5iZWFyZEBt&ctz=Europe/London" }
      ]
    },
    { date: "2026-12-24", tags: ["Christmas Eve", "Charlie off work"], events: [] },
    { date: "2026-12-25", tags: ["Christmas Day", "Bank holiday"], highlight: true, events: [] },
    {
      date: "2026-12-26", tags: ["Boxing Day"],
      events: [
        {
          title: "At Matthew & Laura’s",
          who: "Dom, Charlie, Jasper & Mina",
          start: "10:00", end: "14:00",
          detail: "Exact time to be confirmed",
          kind: "family", flag: "Time TBC",
          slots: ["morning", "lunch"],
          link: "https://www.google.com/calendar/event?eid=cTBzMDRqbDhqZXBqcjQ1dXZuc2RyMjZoNjAgY2hhcmxlc2pvaG5iZWFyZEBt&ctz=Europe/London"
        }
      ]
    },
    {
      date: "2026-12-27", tags: [],
      events: [
        { title: "Matthew & Laura leave for Eastbourne", start: "12:00", end: "14:00", detail: "Away until Wed 30 Dec, about 14:00", kind: "routine", slots: ["lunch"], link: "https://www.google.com/calendar/event?eid=Y2p0MmFlZ3FuaHQ3azV1NjFsc2E5ZWYxZXMgY2hhcmxlc2pvaG5iZWFyZEBt&ctz=Europe/London" }
      ]
    },
    {
      date: "2026-12-28", tags: ["Bank holiday (Boxing Day substitute)"],
      events: [
        { title: "Matthew – hedge laying at Earth Trust", start: "08:30", end: "15:00", detail: "Probably not happening, as Matthew & Laura are in Eastbourne", kind: "routine", slots: ["morning", "lunch", "afternoon"], link: "https://www.google.com/calendar/event?eid=MG5odmw1ZmwyNDZobW84ajA0a2F1djN1bWZfMjAyNjEyMjhUMDgzMDAwWiBjaGFybGVzam9obmJlYXJkQG0&ctz=Europe/London" },
        { title: "Laura – pilates (Benson)", start: "12:30", end: "14:15", detail: "Probably not happening, as Matthew & Laura are in Eastbourne", kind: "routine", slots: ["lunch", "afternoon"], link: "https://www.google.com/calendar/event?eid=OXVqcm8yaGdxNm5sajdxdjNhMG05Mm81MTBfMjAyNjEyMjhUMTIzMDAwWiBjaGFybGVzam9obmJlYXJkQG0&ctz=Europe/London" }
      ]
    },
    {
      date: "2026-12-29", tags: [],
      events: [
        {
          title: "Debbie babysitting Jasper & Mina",
          who: "Charlie & Dom out: escape room + lunch",
          start: "09:45", end: "14:15",
          detail: "Alice in Puzzleland at Escape Hunt Reading at 10:30, then lunch. Both players need to sign the waiver before arriving.",
          kind: "away", label: "Childcare", flag: "Sign waiver",
          slots: ["morning", "lunch", "afternoon"],
          link: "https://www.google.com/calendar/event?eid=Y3JpZGg2YXYwaTZrM25pZ2w3MWZtcTgxa2sgY2hhcmxlc2pvaG5iZWFyZEBt&ctz=Europe/London"
        },
        { title: "Cleaners", start: "09:00", end: "10:00", kind: "routine", slots: ["morning"], link: "https://www.google.com/calendar/event?eid=c3VwM205a2FjbG1xaWMxaGxncDVpcmo0ZzRfMjAyNjEyMjlUMDkwMDAwWiBjaGFybGVzam9obmJlYXJkQG0&ctz=Europe/London" }
      ]
    },
    {
      date: "2026-12-30", tags: [],
      events: [
        { title: "Matthew & Laura back from Eastbourne", start: "14:00", end: "14:00", kind: "routine", slots: ["afternoon"], link: "https://www.google.com/calendar/event?eid=Y2p0MmFlZ3FuaHQ3azV1NjFsc2E5ZWYxZXMgY2hhcmxlc2pvaG5iZWFyZEBt&ctz=Europe/London" }
      ]
    },
    {
      date: "2026-12-31", tags: ["New Year’s Eve"],
      events: [
        { title: "L @ Family Centre", start: "09:00", end: "12:00", kind: "routine", slots: ["morning"], link: "https://www.google.com/calendar/event?eid=anFycWc2a2dkZjV1aGRpczc4ZW9tcG91NzhfMjAyNjEyMzFUMDkwMDAwWiBjaGFybGVzam9obmJlYXJkQG0&ctz=Europe/London" }
      ]
    },
    { date: "2027-01-01", tags: ["New Year’s Day", "Bank holiday"], events: [] },
    {
      date: "2027-01-02", tags: [],
      events: [
        {
          title: "Jasper with Matthew & Laura",
          who: "Jasper",
          start: "10:00", end: "15:00",
          detail: "Monthly visit (moved from Sun 3 Jan)",
          kind: "away", flag: null,
          slots: ["morning", "lunch", "afternoon"],
          link: "https://www.google.com/calendar/event?eid=cGhyNzRmcml0MjBua2hhc3IycGMwODZkM3NfMjAyNzAxMDNUMTAwMDAwWiBjaGFybGVzam9obmJlYXJkQG0&ctz=Europe/London"
        }
      ]
    },
    { date: "2027-01-03", tags: [], events: [] },
    {
      date: "2027-01-04", tags: ["Inset day: Thameside & Newbridge"],
      events: [
        { title: "Matthew – hedge laying at Earth Trust", start: "08:30", end: "15:00", kind: "routine", slots: ["morning", "lunch", "afternoon"], link: "https://www.google.com/calendar/event?eid=MG5odmw1ZmwyNDZobW84ajA0a2F1djN1bWZfMjAyNzAxMDRUMDgzMDAwWiBjaGFybGVzam9obmJlYXJkQG0&ctz=Europe/London" },
        { title: "Laura – pilates (Benson)", start: "12:30", end: "14:15", kind: "routine", slots: ["lunch", "afternoon"], link: "https://www.google.com/calendar/event?eid=OXVqcm8yaGdxNm5sajdxdjNhMG05Mm81MTBfMjAyNzAxMDRUMTIzMDAwWiBjaGFybGVzam9obmJlYXJkQG0&ctz=Europe/London" }
      ]
    }
  ]
};
