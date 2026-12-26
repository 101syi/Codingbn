import {Skeleton} from '../@/components/ui/skeleton';
import {Card} from '../@/components/ui/card';
import Header from './Header';
import Footer from './Footer';
import { Button } from '../@/components/ui/button';

export default function NotFoundPage(){
    return(
        <main>
            <Header />
            <section className='mt-20'>
                <div>
                    <h1>Page Not Found</h1>
                </div>
                <div>
                    <Button>Go to Homepage</Button>
                </div>
                <div className='grid grid-cols-4'>
                    {Array.from({ length: 4 }, (_, index) => (
                    <Card key={index} className="p-4 space-y-3 aspect-3/4 m-1.5">
                        <Skeleton className="h-4 w-12" />
                        <Skeleton className="h-6 w-28" />
                        <Skeleton className="h-24 w-24 mx-auto rounded-md" />
                        <Skeleton className="h-4 w-24" />
                    </Card>
                    ))}    
                </div>
                
    
            </section>
            <Footer />
        </main>
        
       
    );
}