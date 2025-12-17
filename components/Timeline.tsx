import React from 'react';
import { Timeline3D, TimelineEvent } from './ui/3d-interactive-timeline';
import { Star, Heart, Crown, Gem, ArrowDown } from 'lucide-react';

interface TimelineProps {
  onComplete: () => void;
}

export const Timeline: React.FC<TimelineProps> = ({ onComplete }) => {
  const timelineEvents: TimelineEvent[] = [
    {
      id: '1',
      date: '2014',
      title: 'Childhood',
      description:'Хэн хэнийгээ танихгүй , гэнэн цайлган явсан нас шүү дээ. ',
      icon: <Star className="w-5 h-5 md:w-6 md:h-6" />,
      image: '/childhood.png', // Local image from public folder
      category: 'Guileless',
    },
    {
      id: '2',
      date: '2022',
      title: 'The First Meeting',
      description: 'Анх уулзалдаж мар мар инээж хөхрөлдөж байсан дурсамжтай нас л даа. ',
      icon: <Heart className="w-5 h-5 md:w-6 md:h-6" />,
      image: '/firstmeeting.jpeg', // Local image from public folder
      category: 'Friendly',
    },
    {
      id: '3',
      date: '2025',
      title: 'The Present',
      description: 'Жинхэнэ хөл хөдөлгөөнтэй , барын аманд гараа хийхээс буцахгүй насан дээрээ гоё байгаарай.',
      icon: <Crown className="w-5 h-5 md:w-6 md:h-6" />,
      image: '/present.jpeg', // Local image from public folder
      category: 'Wonderful',
    },
    {
      id: '4',
      date: 'Future',
      title: 'The Horizon',
      description: 'Хүн ирээдүйгээ сонгодог жамтай. Чамайг сайн эмч сайн хань болох байхаа гэж бодож байна,',
      icon: <Gem className="w-5 h-5 md:w-6 md:h-6" />,
      image: '/future.jpg', // Local image from public folder
      category: 'Powerful',
    },
  ];

  return (
    <div className="bg-[#0a0a0f] relative">
      <Timeline3D 
        events={timelineEvents}
      />
      
      {/* Final Call to Action - Placed after the last scroll section */}
      <div className="h-[50vh] flex items-center justify-center bg-[#0a0a0f] relative z-20">
         <button 
            onClick={onComplete}
            className="group relative px-8 py-4 bg-transparent overflow-hidden rounded-sm"
        >
            <div className="absolute inset-0 w-0 bg-gold/10 transition-all duration-[250ms] ease-out group-hover:w-full"></div>
            <div className="relative flex flex-col items-center gap-3">
                <span className="text-gold font-cinematic text-sm tracking-[0.3em] uppercase">Enter The Vault</span>
                <ArrowDown className="text-gold animate-bounce w-5 h-5" />
            </div>
            <div className="absolute bottom-0 left-0 h-[1px] w-full bg-gold/30"></div>
        </button>
      </div>
    </div>
  );
};