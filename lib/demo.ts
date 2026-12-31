import type {Note} from './types';
// Original example plans based on the official resources in docs/DESIGN.md.
// These are not submissions by real people; no social proof is fabricated.
const ideas = [
['Make a game for Sprig.','Build a small game with my own sprites, maps, and rules. Start with one playable level and let someone else test it.\n\nStarting point: https://sprig.hackclub.com/','Example / games','butter',0],
['Draw something with JavaScript.','Try the Blot editor and use code to make a drawing. Learn how a few simple rules can produce a whole page of shapes.\n\nStarting point: https://blot.hackclub.com/','Example / art','rose',0],
['Start a club at school.','Find a teacher, a room, and a few people who want to make things. Use the Hack Club resources to run our first meeting.\n\nStarting point: https://clubs.hackclub.com/','Example / community','blue',0],
['Finish a Godot game.','Work through the platformer Jam, make a level of my own, and give the game a proper ending. Share a playable build.\n\nStarting point: https://jams.hackclub.com/','Example / game dev','green',0],
['Design my first circuit board.','Learn what goes into a PCB by following the Solder guide. Draw the circuit, route the board, and understand the parts before ordering anything.\n\nStarting point: https://solder.hackclub.com/','Example / hardware','butter',0],
['Make a website that is mine.','Build a small personal site and put a finished project on it. Start with HTML and CSS, then add one useful interaction.\n\nStarting point: https://jams.hackclub.com/','Example / web','lilac',0],
['Help with an open-source project.','Choose a Hack Club tool I use, read its contribution guide, and work on a small documentation fix or bug report.\n\nStarting point: https://github.com/hackclub','Example / open source','blue',0],
['Run a workshop with friends.','Pick a Jam, try it myself, then invite a few people to build alongside me. Leave time to show everyone what we made.\n\nStarting point: https://jams.hackclub.com/','Example / learning','rose',0],
] as const;
export const demoNotes:Note[]=ideas.map(([title,body,author,color,stars],i)=>({id:`example-${i+1}`,title,body,author,color,stars,starred:false,mine:false,done:false,created_at:'2026-12-31T12:00:00Z'}));
