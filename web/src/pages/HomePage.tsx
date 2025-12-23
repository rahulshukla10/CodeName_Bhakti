import { useTranslation } from 'react-i18next';

export default function HomePage() {
  const { t } = useTranslation();

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">{t('home.welcome')}</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">{t('home.nearbyMandirs')}</h2>
          {/* TODO: Implement nearby mandirs list */}
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">{t('home.upcomingEvents')}</h2>
          {/* TODO: Implement upcoming events list */}
        </div>
      </div>
    </div>
  );
}

