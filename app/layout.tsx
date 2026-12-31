import type {Metadata} from 'next';
import './globals.css';
export const metadata:Metadata={title:'365 days / 2027',description:'What do you want to do in 2027? A wall of notes from Hack Clubbers, past and present.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
