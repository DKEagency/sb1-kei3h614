import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Calendar from 'react-calendar';
import { format, addDays, isSameDay, isAfter, isBefore, addMonths } from 'date-fns';
import { fr } from 'date-fns/locale';
import { Clock, CreditCard, Mail, MessageSquare, Calendar as CalendarIcon, Check, X, ChevronRight } from 'lucide-react';
import CoachingCard from '../components/CoachingCard';

type ValuePiece = Date | null;
type Value = ValuePiece | [ValuePiece, ValuePiece];

// Types pour les disponibilités
interface TimeSlot {
  time: string;
  available: boolean;
}

interface Availability {
  date: Date;
  slots: TimeSlot[];
}

const Booking: React.FC = () => {
  const [date, setDate] = useState<Value>(new Date());
  const [time, setTime] = useState<string | null>(null);
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const [step, setStep] = useState<number>(1);
  const [availabilities, setAvailabilities] = useState<Availability[]>([]);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: '',
    cardNumber: '',
    expiry: '',
    cvc: '',
    acceptTerms: false
  });
  const [bookingComplete, setBookingComplete] = useState(false);

  // Générer des disponibilités fictives pour la démo
  useEffect(() => {
    const generateAvailabilities = () => {
      const today = new Date();
      const availabilitiesData: Availability[] = [];
      
      // Générer des disponibilités pour les 3 prochains mois
      for (let i = 0; i < 90; i++) {
        const currentDate = addDays(today, i);
        
        // Pas de disponibilités le dimanche (0) et le samedi (6)
        if (currentDate.getDay() === 0 || currentDate.getDay() === 6) continue;
        
        // Créer des créneaux horaires avec disponibilité aléatoire
        const slots: TimeSlot[] = [];
        const startHour = 10;
        const endHour = 19;
        
        for (let hour = startHour; hour <= endHour; hour += 2) {
          // Disponibilité aléatoire (70% de chance d'être disponible)
          const isAvailable = Math.random() > 0.3;
          slots.push({
            time: `${hour}:00`,
            available: isAvailable
          });
        }
        
        availabilitiesData.push({
          date: currentDate,
          slots: slots
        });
      }
      
      setAvailabilities(availabilitiesData);
    };
    
    generateAvailabilities();
  }, []);

  // Vérifier si une date a des disponibilités
  const hasAvailability = (date: Date): boolean => {
    const availability = availabilities.find(a => isSameDay(a.date, date));
    if (!availability) return false;
    return availability.slots.some(slot => slot.available);
  };

  // Obtenir les créneaux disponibles pour une date
  const getAvailableSlots = (date: Date | null): TimeSlot[] => {
    if (!date) return [];
    const availability = availabilities.find(a => isSameDay(a.date, date));
    if (!availability) return [];
    return availability.slots;
  };

  // Fonction pour déterminer les classes CSS des dates dans le calendrier
  const tileClassName = ({ date, view }: { date: Date; view: string }): string => {
    if (view !== 'month') return '';
    
    const today = new Date();
    
    // Dates passées
    if (isBefore(date, today) && !isSameDay(date, today)) {
      return 'bg-poker-gray/30 text-gray-600 cursor-not-allowed';
    }
    
    // Dates avec disponibilités
    if (hasAvailability(date)) {
      return 'bg-poker-dark hover:bg-poker-red/30 cursor-pointer';
    }
    
    // Dates sans disponibilités
    return 'bg-poker-gray/30 text-gray-600 cursor-not-allowed';
  };

  // Fonction pour désactiver certaines dates dans le calendrier
  const tileDisabled = ({ date, view }: { date: Date; view: string }): boolean => {
    if (view !== 'month') return false;
    
    const today = new Date();
    
    // Désactiver les dates passées et celles sans disponibilités
    return (isBefore(date, today) && !isSameDay(date, today)) || !hasAvailability(date);
  };

  // Handle date change
  const handleDateChange = (value: Value) => {
    if (value instanceof Date) {
      setDate(value);
      setTime(null); // Reset time when date changes
    }
  };

  // Handle time selection
  const handleTimeSelection = (selectedTime: string) => {
    setTime(selectedTime);
  };

  // Handle package selection
  const handlePackageSelection = (packageName: string) => {
    setSelectedPackage(packageName);
    setStep(2);
  };

  // Handle form input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    });
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Ici, vous enverriez normalement les données à votre backend
    setBookingComplete(true);
  };

  // Fonction pour continuer à l'étape suivante
  const goToNextStep = () => {
    if (step === 2 && time) {
      setStep(3);
    }
  };

  // Fonction pour revenir à l'étape précédente
  const goToPreviousStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  // Formater la date pour l'affichage
  const formatDate = (date: Date | null): string => {
    if (!date) return '';
    return format(date, 'EEEE d MMMM yyyy', { locale: fr });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 bg-card-pattern bg-cover bg-center">
        <div className="absolute inset-0 bg-poker-black bg-opacity-80"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Réservation de Coaching</h1>
            <p className="text-xl text-gray-300 mb-8">
              Choisissez votre formule, sélectionnez une date et un créneau horaire disponible, 
              et commencez votre progression dès maintenant.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Booking Process Section */}
      <section className="py-20 bg-poker-black">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="flex justify-center mb-16">
              <div className="flex items-center">
                <div className={`w-10 h-10 rounded-full ${step >= 1 ? 'bg-poker-red' : 'bg-poker-gray'} flex items-center justify-center text-white font-bold`}>1</div>
                <div className="mx-2 text-sm text-gray-400">Choisir une formule</div>
                <div className={`w-16 h-1 ${step >= 2 ? 'bg-poker-red' : 'bg-poker-gray'}`}></div>
              </div>
              <div className="flex items-center">
                <div className={`w-10 h-10 rounded-full ${step >= 2 ? 'bg-poker-red' : 'bg-poker-gray'} flex items-center justify-center text-white font-bold`}>2</div>
                <div className="mx-2 text-sm text-gray-400">Sélectionner une date</div>
                <div className={`w-16 h-1 ${step >= 3 ? 'bg-poker-red' : 'bg-poker-gray'}`}></div>
              </div>
              <div className="flex items-center">
                <div className={`w-10 h-10 rounded-full ${step >= 3 ? 'bg-poker-red' : 'bg-poker-gray'} flex items-center justify-center text-white font-bold`}>3</div>
                <div className="mx-2 text-sm text-gray-400">Confirmer et payer</div>
              </div>
            </div>

            {/* Step 1: Choose Package */}
            {step === 1 && (
              <div>
                <h2 className="text-2xl font-bold mb-8 text-center">Choisissez votre formule de coaching</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <CoachingCard 
                    title="Pack Express"
                    price={60}
                    duration={1}
                    features={[
                      "Analyse d'une session ou d'une main spécifique",
                      "Résolution d'un problème technique ou stratégique",
                      "Conseils rapides sur un point précis",
                      "Session en visio avec partage d'écran"
                    ]}
                    isPopular={false}
                    onSelect={() => handlePackageSelection("Pack Express")}
                  />
                  
                  <CoachingCard 
                    title="Pack Stratégie"
                    price={275}
                    hourlyRate={55}
                    duration={5}
                    features={[
                      "Travail en profondeur sur la prise de décision",
                      "Amélioration du jeu préflop et postflop",
                      "Gestion de bankroll et adaptation aux adversaires",
                      "Suivi entre les sessions et support par message"
                    ]}
                    isPopular={true}
                    onSelect={() => handlePackageSelection("Pack Stratégie")}
                  />
                  
                  <CoachingCard 
                    title="Pack Performance"
                    price={500}
                    hourlyRate={50}
                    duration={10}
                    features={[
                      "Approche avancée avec analyse GTO et exploitante",
                      "Stratégies en cash game et tournois",
                      "Accompagnement personnalisé avec review régulière",
                      "Accès à des ressources exclusives et exercices"
                    ]}
                    isPopular={false}
                    onSelect={() => handlePackageSelection("Pack Performance")}
                  />
                </div>
              </div>
            )}

            {/* Step 2: Choose Date and Time */}
            {step === 2 && (
              <div>
                <h2 className="text-2xl font-bold mb-8 text-center">Sélectionnez une date et un créneau horaire</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-bold mb-4 flex items-center">
                      <CalendarIcon size={20} className="mr-2 text-poker-red" />
                      Choisissez une date
                    </h3>
                    <div className="bg-poker-dark p-4 rounded-lg">
                      <Calendar 
                        onChange={handleDateChange} 
                        value={date} 
                        minDate={new Date()} 
                        maxDate={addMonths(new Date(), 3)}
                        className="react-calendar"
                        tileClassName={tileClassName}
                        tileDisabled={tileDisabled}
                        locale="fr-FR"
                        formatDay={(locale, date) => format(date, 'd')}
                        formatMonthYear={(locale, date) => format(date, 'MMMM yyyy', { locale: fr })}
                        next2Label={null}
                        prev2Label={null}
                      />
                      <div className="mt-4 flex items-center justify-between text-sm text-gray-400">
                        <div className="flex items-center">
                          <div className="w-4 h-4 bg-poker-dark border border-poker-red/30 rounded-sm mr-2"></div>
                          <span>Disponible</span>
                        </div>
                        <div className="flex items-center">
                          <div className="w-4 h-4 bg-poker-gray/30 rounded-sm mr-2"></div>
                          <span>Non disponible</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-4 flex items-center">
                      <Clock size={20} className="mr-2 text-poker-red" />
                      Créneaux disponibles
                    </h3>
                    {date instanceof Date ? (
                      <div className="bg-poker-dark p-6 rounded-lg h-full">
                        <div className="mb-4">
                          <p className="text-lg font-medium capitalize">
                            {formatDate(date instanceof Date ? date : null)}
                          </p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          {getAvailableSlots(date instanceof Date ? date : null).map((slot) => (
                            <button
                              key={slot.time}
                              className={`p-4 rounded-md flex items-center justify-center transition-colors ${
                                !slot.available 
                                  ? 'bg-poker-gray/30 text-gray-500 cursor-not-allowed' 
                                  : time === slot.time 
                                    ? 'bg-poker-red text-white' 
                                    : 'bg-poker-gray text-white hover:bg-poker-red/70'
                              }`}
                              onClick={() => slot.available && handleTimeSelection(slot.time)}
                              disabled={!slot.available}
                            >
                              <Clock size={18} className="mr-2" />
                              <span>{slot.time}</span>
                              {!slot.available && (
                                <X size={18} className="ml-2 text-gray-500" />
                              )}
                              {slot.available && time === slot.time && (
                                <Check size={18} className="ml-2" />
                              )}
                            </button>
                          ))}
                        </div>
                        {getAvailableSlots(date instanceof Date ? date : null).length === 0 && (
                          <div className="text-center py-8">
                            <p className="text-gray-400">Aucun créneau disponible pour cette date.</p>
                            <p className="text-gray-400 mt-2">Veuillez sélectionner une autre date.</p>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="bg-poker-dark p-6 rounded-lg h-full flex items-center justify-center">
                        <p className="text-gray-400">Veuillez d'abord sélectionner une date.</p>
                      </div>
                    )}
                  </div>
                </div>
                <div className="mt-8 flex justify-between">
                  <button 
                    className="btn-secondary flex items-center"
                    onClick={goToPreviousStep}
                  >
                    Retour
                  </button>
                  <button 
                    className={`btn-primary flex items-center ${!time ? 'opacity-50 cursor-not-allowed' : ''}`}
                    disabled={!time}
                    onClick={goToNextStep}
                  >
                    Continuer
                    <ChevronRight size={18} className="ml-2" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Confirmation and Payment */}
            {step === 3 && !bookingComplete && (
              <div>
                <h2 className="text-2xl font-bold mb-8 text-center">Confirmez votre réservation</h2>
                <div className="bg-poker-dark p-6 rounded-lg mb-8">
                  <h3 className="text-xl font-bold mb-4">Récapitulatif de votre réservation</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center pb-2 border-b border-poker-gray">
                      <span className="text-gray-400">Formule</span>
                      <span className="font-bold">{selectedPackage}</span>
                    </div>
                    <div className="flex justify-between items-center pb-2 border-b border-poker-gray">
                      <span className="text-gray-400">Date</span>
                      <span className="font-bold capitalize">
                        {formatDate(date instanceof Date ? date : null)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center pb-2 border-b border-poker-gray">
                      <span className="text-gray-400">Heure</span>
                      <span className="font-bold">{time}</span>
                    </div>
                    <div className="flex justify-between items-center pb-2 border-b border-poker-gray">
                      <span className="text-gray-400">Durée</span>
                      <span className="font-bold">
                        {selectedPackage === "Pack Express" ? "1 heure" : 
                         selectedPackage === "Pack Stratégie" ? "5 heures (réparties en plusieurs sessions)" :
                         "10 heures (réparties en plusieurs sessions)"}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-xl">
                      <span className="text-gray-400">Total</span>
                      <span className="font-bold text-poker-red">
                        {selectedPackage === "Pack Express" ? "60€" : 
                         selectedPackage === "Pack Stratégie" ? "275€" : "500€"}
                      </span>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="bg-poker-dark p-6 rounded-lg mb-8">
                    <h3 className="text-xl font-bold mb-4">Informations de contact</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-gray-400 mb-2">Prénom</label>
                        <input 
                          type="text" 
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 bg-poker-gray text-white rounded-md focus:outline-none focus:ring-2 focus:ring-poker-red"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-gray-400 mb-2">Nom</label>
                        <input 
                          type="text" 
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 bg-poker-gray text-white rounded-md focus:outline-none focus:ring-2 focus:ring-poker-red"
                          required
                        />
                      </div>
                    </div>
                    <div className="mb-4">
                      <label className="block text-gray-400 mb-2">Email</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Mail size={18} className="text-gray-400" />
                        </div>
                        <input 
                          type="email" 
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full pl-10 px-4 py-2 bg-poker-gray text-white rounded-md focus:outline-none focus:ring-2 focus:ring-poker-red"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-gray-400 mb-2">Message (optionnel)</label>
                      <div className="relative">
                        <div className="absolute top-3 left-3 pointer-events-none">
                          <MessageSquare size={18} className="text-gray-400" />
                        </div>
                        <textarea 
                          rows={4}
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          className="w-full pl-10 px-4 py-2 bg-poker-gray text-white rounded-md focus:outline-none focus:ring-2 focus:ring-poker-red"
                          placeholder="Précisez vos attentes, votre niveau, vos objectifs..."
                        ></textarea>
                      </div>
                    </div>
                  </div>

                  <div className="bg-poker-dark p-6 rounded-lg mb-8">
                    <h3 className="text-xl font-bold mb-4">Paiement</h3>
                    <div className="mb-4">
                      <label className="block text-gray-400 mb-2">Numéro de carte</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <CreditCard size={18} className="text-gray-400" />
                        </div>
                        <input 
                          type="text" 
                          name="cardNumber"
                          value={formData.cardNumber}
                          onChange={handleInputChange}
                          className="w-full pl-10 px-4 py-2 bg-poker-gray text-white rounded-md focus:outline-none focus:ring-2 focus:ring-poker-red"
                          placeholder="1234 5678 9012 3456"
                          required
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-gray-400 mb-2">Date d'expiration</label>
                        <input 
                          type="text" 
                          name="expiry"
                          value={formData.expiry}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 bg-poker-gray text-white rounded-md focus:outline-none focus:ring-2 focus:ring-poker-red"
                          placeholder="MM/AA"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-gray-400 mb-2">CVC</label>
                        <input 
                          type="text" 
                          name="cvc"
                          value={formData.cvc}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 bg-poker-gray text-white rounded-md focus:outline-none focus:ring-2 focus:ring-poker-red"
                          placeholder="123"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="flex items-center">
                        <input 
                          type="checkbox" 
                          name="acceptTerms"
                          checked={formData.acceptTerms}
                          onChange={handleInputChange}
                          className="mr-2"
                          required
                        />
                        <span className="text-gray-400">J'accepte les conditions générales de vente</span>
                      </label>
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <button 
                      type="button"
                      className="btn-secondary flex items-center"
                      onClick={goToPreviousStep}
                    >
                      Retour
                    </button>
                    <button 
                      type="submit" 
                      className="btn-primary text-lg px-8 py-4"
                    >
                      Confirmer et payer {selectedPackage === "Pack Express" ? "60€" : 
                                          selectedPackage === "Pack Stratégie" ? "275€" : "500€"}
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Booking Complete */}
            {bookingComplete && (
              <div className="bg-poker-dark p-8 rounded-lg text-center">
                <div className="w-20 h-20 bg-poker-red/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check size={40} className="text-poker-red" />
                </div>
                <h2 className="text-2xl font-bold mb-4">Réservation confirmée !</h2>
                <p className="text-xl text-gray-300 mb-6">
                  Votre session de coaching a été réservée avec succès.
                </p>
                <div className="bg-poker-black p-6 rounded-lg mb-8 text-left">
                  <h3 className="text-xl font-bold mb-4">Détails de votre réservation</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center pb-2 border-b border-poker-gray">
                      <span className="text-gray-400">Formule</span>
                      <span className="font-bold">{selectedPackage}</span>
                    </div>
                    <div className="flex justify-between items-center pb-2 border-b border-poker-gray">
                      <span className="text-gray-400">Date</span>
                      <span className="font-bold capitalize">
                        {formatDate(date instanceof Date ? date : null)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center pb-2 border-b border-poker-gray">
                      <span className="text-gray-400">Heure</span>
                      <span className="font-bold">{time}</span>
                    </div>
                  </div>
                </div>
                <p className="text-gray-400 mb-8">
                  Un email de confirmation a été envoyé à <span className="text-poker-white">{formData.email}</span>.<br />
                  Vous recevrez également un rappel 24 heures avant votre session.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <button 
                    className="btn-primary"
                    onClick={() => window.location.href = '/'}
                  >
                    Retour à l'accueil
                  </button>
                  <button 
                    className="btn-secondary"
                    onClick={() => {
                      setBookingComplete(false);
                      setStep(1);
                      setSelectedPackage(null);
                      setDate(new Date());
                      setTime(null);
                      setFormData({
                        firstName: '',
                        lastName: '',
                        email: '',
                        message: '',
                        cardNumber: '',
                        expiry: '',
                        cvc: '',
                        acceptTerms: false
                      });
                    }}
                  >
                    Réserver une autre session
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Calendar Section en pied de page */}
      <section className="py-16 bg-poker-dark">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Calendrier de réservation</h2>
            <p className="text-center text-gray-300 mb-8">
              Consultez les disponibilités pour les prochains mois et réservez votre créneau de coaching.
            </p>
            
            <div className="bg-poker-black p-6 rounded-lg shadow-xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-bold mb-4 flex items-center">
                    <CalendarIcon size={20} className="mr-2 text-poker-red" />
                    Disponibilités
                  </h3>
                  <Calendar 
                    onChange={handleDateChange} 
                    value={date} 
                    minDate={new Date()} 
                    maxDate={addMonths(new Date(), 3)}
                    className="react-calendar"
                    tileClassName={tileClassName}
                    tileDisabled={tileDisabled}
                    locale="fr-FR"
                    formatDay={(locale, date) => format(date, 'd')}
                    formatMonthYear={(locale, date) => format(date, 'MMMM yyyy', { locale: fr })}
                    next2Label={null}
                    prev2Label={null}
                  />
                  <div className="mt-4 flex items-center justify-between text-sm text-gray-400">
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-poker-dark border border-poker-red/30 rounded-sm mr-2"></div>
                      <span>Disponible</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-poker-gray/30 rounded-sm mr-2"></div>
                      <span>Non disponible</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold mb-4 flex items-center">
                    <Clock size={20} className="mr-2 text-poker-red" />
                    Horaires de coaching
                  </h3>
                  <div className="bg-poker-dark p-6 rounded-lg">
                    <p className="text-gray-300 mb-4">
                      Les sessions de coaching sont disponibles du lundi au vendredi, entre 10h et 19h.
                    </p>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center pb-2 border-b border-poker-gray">
                        <span>Lundi - Vendredi</span>
                        <span className="font-bold">10h - 19h</span>
                      </div>
                      <div className="flex justify-between items-center pb-2 border-b border-poker-gray">
                        <span>Samedi - Dimanche</span>
                        <span className="font-bold text-gray-400">Fermé</span>
                      </div>
                    </div>
                    <div className="mt-6">
                      <h4 className="font-bold mb-2">Informations importantes :</h4>
                      <ul className="list-disc pl-5 space-y-2 text-gray-300">
                        <li>Les sessions durent généralement 1 à 2 heures</li>
                        <li>Possibilité de réserver jusqu'à 3 mois à l'avance</li>
                        <li>Annulation gratuite jusqu'à 24h avant la session</li>
                        <li>En cas d'empêchement, contactez-moi pour reporter</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 text-center">
                <p className="text-gray-300 mb-6">
                  Vous ne trouvez pas de créneau qui vous convient ? Contactez-moi pour trouver une solution adaptée à votre emploi du temps.
                </p>
                <a href="/contact" className="btn-secondary">
                  Me contacter
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Booking;