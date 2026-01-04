
import React, { useState, useEffect } from 'react';
import { ChapolinTheme } from './components/ChapolinTheme';
import { MapView } from './components/MapView';
import { GeoLocation, AppMode } from './types';
import { calculateDistance } from './services/locationService';
import { findNearbyPlaces } from './services/geminiService';
import { getRandomQuote } from './services/chapolinQuotes';
import { Navigation, Share2, MapPin, Search, MessageCircle, RefreshCw } from 'lucide-react';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>(AppMode.HOME);
  const [myLocation, setMyLocation] = useState<GeoLocation | null>(null);
  const [targetLocation, setTargetLocation] = useState<GeoLocation | null>(null);
  const [distance, setDistance] = useState<number>(0);
  const [chapolinMessage, setChapolinMessage] = useState<string>("Sigam-me os bons!");
  const [isLocating, setIsLocating] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<string>("");

  // Initialize Location
  useEffect(() => {
    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const newPos = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        };
        setMyLocation(newPos);
        setIsLocating(false);
      },
      (err) => {
        console.error(err);
        setChapolinMessage("Oh! E agora? Quem poderá me defender? (Erro de GPS)");
        setIsLocating(false);
      },
      { enableHighAccuracy: true }
    );

    // Check URL params for shared location
    const params = new URLSearchParams(window.location.search);
    const sharedLat = params.get('lat');
    const sharedLng = params.get('lng');

    if (sharedLat && sharedLng) {
      setTargetLocation({
        lat: parseFloat(sharedLat),
        lng: parseFloat(sharedLng),
      });
      setMode(AppMode.FOLLOWER);
      setChapolinMessage(getRandomQuote('general'));
    }

    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  // Update distance
  useEffect(() => {
    if (myLocation && targetLocation) {
      const dist = calculateDistance(myLocation, targetLocation);
      setDistance(dist);
    }
  }, [myLocation, targetLocation]);

  const handleStartSharing = () => {
    if (!myLocation) return;
    setMode(AppMode.LEADER);
    setTargetLocation(myLocation);
    setChapolinMessage(getRandomQuote('general'));
  };

  const handleShareWhatsApp = () => {
    if (!myLocation) return;
    const url = `${window.location.origin}${window.location.pathname}?lat=${myLocation.lat}&lng=${myLocation.lng}`;
    const text = `Sigam-me os bons! Estou aqui: ${url}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!myLocation || !searchQuery) return;
    setSearchResults("Consultando o Dicionário do Chapolin...");
    const result = await findNearbyPlaces(searchQuery, myLocation);
    setSearchResults(result);
  };

  const refreshAdvice = () => {
    const type = distance === 0 ? 'general' : distance < 50 ? 'close' : 'far';
    setChapolinMessage(getRandomQuote(type));
  };

  return (
    <ChapolinTheme>
      {/* Loading Overlay */}
      {isLocating && (
        <div className="absolute inset-0 bg-red-600 z-50 flex items-center justify-center flex-col text-white">
           <div className="animate-spin text-yellow-400 mb-4">
              <Navigation size={48} />
           </div>
           <p className="font-bold text-xl animate-pulse">Calibrando anteninhas de vinil...</p>
        </div>
      )}

      {/* Main Container */}
      <div className="flex flex-col h-[calc(100vh-80px)] md:flex-row gap-4 p-4">
        
        {/* Map Area */}
        <div className="flex-1 min-h-[50vh] md:min-h-0 relative">
          <MapView myLocation={myLocation} targetLocation={targetLocation} />
          
          {/* Distance Badge */}
          {mode === AppMode.FOLLOWER && distance > 0 && (
            <div className="absolute top-4 left-4 z-[400] bg-yellow-400 border-2 border-red-600 px-4 py-2 rounded-lg shadow-xl animate-bounce">
              <span className="text-red-700 font-bold text-lg block text-center leading-tight">Distância</span>
              <span className="text-2xl font-black text-red-800 block text-center">{Math.round(distance)}m</span>
            </div>
          )}
        </div>

        {/* Controls Area */}
        <div className="w-full md:w-96 flex flex-col gap-4 overflow-y-auto pb-4">
          
          {/* Chapolin Message Box */}
          <div className="bg-white border-4 border-yellow-400 rounded-xl p-4 shadow-lg relative mt-6 transition-all hover:scale-[1.02]">
             <div className="absolute -top-5 -left-3 rotate-[-10deg] bg-red-600 text-yellow-400 font-bold px-3 py-1 rounded shadow-md border border-yellow-400 flex items-center gap-1">
               <RefreshCw size={14} className="animate-spin-slow" />
               Bordão
             </div>
             <p className="text-gray-800 italic text-lg pt-2 font-medium">"{chapolinMessage}"</p>
             <button 
                onClick={refreshAdvice}
                className="mt-3 text-xs text-red-600 font-bold uppercase hover:underline flex items-center gap-1"
             >
               Outro conselho?
             </button>
          </div>

          {/* Mode: Home */}
          {mode === AppMode.HOME && (
            <div className="flex flex-col gap-4 mt-auto">
              <button 
                onClick={handleStartSharing}
                className="bg-yellow-400 hover:bg-yellow-300 text-red-700 font-black py-4 px-6 rounded-xl shadow-[0_4px_0_rgb(180,83,9)] active:shadow-none active:translate-y-1 transition-all flex items-center justify-center gap-3 text-xl"
              >
                <MapPin className="w-6 h-6" />
                COMEÇAR TRAJETO
              </button>
              
              <div className="text-center text-white/90 text-sm bg-red-700/30 p-3 rounded-lg border border-red-400/20">
                Compartilhe sua localização para que os outros sigam seus passos com astúcia!
              </div>
            </div>
          )}

          {/* Mode: Leader */}
          {mode === AppMode.LEADER && (
            <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4">
               <div className="bg-red-800/20 p-4 rounded-lg border border-red-400/30">
                 <h3 className="font-bold text-yellow-400 mb-2">Painel do Líder</h3>
                 <p className="text-sm mb-4 text-white">Você é o Polegar Vermelho agora. Compartilhe o link com quem vai te seguir!</p>
                 
                 <button 
                  onClick={handleShareWhatsApp}
                  className="w-full bg-green-500 hover:bg-green-400 text-white font-bold py-3 px-4 rounded-lg shadow-lg flex items-center justify-center gap-2 transition-transform active:scale-95"
                 >
                   <MessageCircle className="w-5 h-5" />
                   Enviar no WhatsApp
                 </button>
               </div>

               {/* Search Integration */}
               <form onSubmit={handleSearch} className="bg-white/10 p-4 rounded-lg border border-white/10">
                  <label className="text-xs font-bold text-yellow-400 uppercase mb-1 block">Ponto de Encontro (Maps AI)</label>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Ex: Churrascaria..."
                      className="flex-1 bg-white text-red-900 rounded px-3 py-2 outline-none focus:ring-2 focus:ring-yellow-400 placeholder:text-gray-400"
                    />
                    <button type="submit" className="bg-yellow-400 text-red-600 p-2 rounded hover:bg-yellow-300 shadow-md">
                      <Search className="w-5 h-5" />
                    </button>
                  </div>
                  {searchResults && (
                    <div className="mt-2 text-sm bg-yellow-50 text-red-900 p-3 rounded border-2 border-yellow-200 max-h-48 overflow-y-auto whitespace-pre-wrap shadow-inner font-medium">
                      {searchResults}
                    </div>
                  )}
               </form>
            </div>
          )}

          {/* Mode: Follower */}
          {mode === AppMode.FOLLOWER && (
             <div className="flex flex-col gap-4">
               <div className="bg-yellow-400 text-red-800 p-4 rounded-xl shadow-lg border-2 border-red-600">
                 <h2 className="font-black text-xl mb-1">MODO SEGUIDOR</h2>
                 <p className="text-sm font-semibold">O Líder está marcado com o escudo CH no mapa. Não o perca de vista!</p>
               </div>
               
               <button 
                  onClick={refreshAdvice}
                  className="bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold py-3 rounded-lg text-sm flex items-center justify-center gap-2"
               >
                 <RefreshCw size={16} />
                 Mudar Bordão
               </button>
             </div>
          )}

        </div>
      </div>
    </ChapolinTheme>
  );
};

export default App;
