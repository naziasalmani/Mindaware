import React, { useState } from 'react';
import { ArrowLeft, ChevronRight, X, MapPin, Phone, Navigation } from 'lucide-react';

function EmergencyHelpScreen({ onBack = () => {}, onNavigate = () => {}, onOpenCenter = () => {} }) {
  const [particles] = useState(
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 4 + 3,
      delay: Math.random() * 2
    }))
  );

  const [showMap, setShowMap] = useState(false);
  const [selectedCenter, setSelectedCenter] = useState(null);

  const emergencyContacts = [
    {
      name: 'India Mental Health Helpline',
      number: '14416',
      icon: '🇮🇳',
      tel: 'tel:14416'
    },
    {
      name: 'Kiran Helpline',
      number: '1800-599-0019',
      icon: '📞',
      tel: 'tel:18005990019'
    },
    {
      name: 'AASRA Support',
      number: '+91 22 2754 6669',
      icon: '💬',
      tel: 'tel:+912227546669'
    },
    {
      name: 'Vandrevala Foundation',
      number: '1860-2662-345',
      icon: '🆘',
      tel: 'tel:18602662345'
    },
    {
      name: 'iCall Psychosocial Helpline',
      number: '9152987821',
      icon: '🤝',
      tel: 'tel:9152987821'
    }
  ];

  const quickActions = [
    {
      title: 'Start 2-Min Calm Breathing',
      icon: '🧘',
      action: 'breathing'
    },
    {
      title: 'Listen to Calming Music',
      icon: '🎵',
      action: 'music'
    },
    {
      title: '5-4-3-2-1 Grounding',
      icon: '🌟',
      action: 'grounding'
    }
  ];

  const handleAction = (action) => {
    onNavigate(action);
  };

  // Comprehensive list of rehabilitation centers across India
  const rehabCenters = [
    { id: 1, name: 'AIIMS De-addiction Centre', city: 'New Delhi', state: 'Delhi', lat: 28.5672, lng: 77.2100, phone: '+91-11-26588500', type: 'Government' },
    { id: 2, name: 'VIMHANS (Vidyasagar Institute of Mental Health)', city: 'New Delhi', state: 'Delhi', lat: 28.5355, lng: 77.2503, phone: '+91-11-26692810', type: 'Government' },
    { id: 3, name: 'Ashiana De-addiction Centre', city: 'Gurugram', state: 'Haryana', lat: 28.4595, lng: 77.0266, phone: '+91-124-4886666', type: 'Private' },
    { id: 4, name: 'Tulasi Healthcare', city: 'New Delhi', state: 'Delhi', lat: 28.6139, lng: 77.2090, phone: '+91-11-47024702', type: 'Private' },
    { id: 5, name: 'Navjeevan De-addiction Centre', city: 'Chandigarh', state: 'Chandigarh', lat: 30.7333, lng: 76.7794, phone: '+91-172-2792777', type: 'NGO' },
    { id: 6, name: 'Muktangan De-addiction Centre', city: 'Pune', state: 'Maharashtra', lat: 18.5204, lng: 73.8567, phone: '+91-20-24331122', type: 'NGO' },
    { id: 7, name: 'Nasha Mukti Kendra', city: 'Amritsar', state: 'Punjab', lat: 31.6340, lng: 74.8723, phone: '+91-183-2227788', type: 'Private' },
    { id: 8, name: 'Government Psychiatric Hospital', city: 'Amritsar', state: 'Punjab', lat: 31.6160, lng: 74.8534, phone: '+91-183-2503456', type: 'Government' },
    { id: 9, name: 'Kripa Foundation', city: 'Mumbai', state: 'Maharashtra', lat: 19.0760, lng: 72.8777, phone: '+91-22-26450611', type: 'NGO' },
    { id: 10, name: 'Muktangan Rehabilitation Centre', city: 'Mumbai', state: 'Maharashtra', lat: 19.1136, lng: 72.8697, phone: '+91-22-28395806', type: 'NGO' },
    { id: 11, name: 'CEHAT (Centre for Enquiry into Health)', city: 'Mumbai', state: 'Maharashtra', lat: 19.0330, lng: 72.8569, phone: '+91-22-26673154', type: 'NGO' },
    { id: 12, name: 'Sion Hospital De-addiction Centre', city: 'Mumbai', state: 'Maharashtra', lat: 19.0433, lng: 72.8626, phone: '+91-22-24076381', type: 'Government' },
    { id: 13, name: 'Nasha Mukti Kendra Ahmedabad', city: 'Ahmedabad', state: 'Gujarat', lat: 23.0225, lng: 72.5714, phone: '+91-79-27550077', type: 'Private' },
    { id: 14, name: 'Civil Hospital De-addiction Centre', city: 'Ahmedabad', state: 'Gujarat', lat: 23.0330, lng: 72.5698, phone: '+91-79-22680074', type: 'Government' },
    { id: 15, name: 'Sahyog De-addiction Centre', city: 'Pune', state: 'Maharashtra', lat: 18.5196, lng: 73.8553, phone: '+91-20-25672244', type: 'NGO' },
    { id: 16, name: 'NIMHANS (National Institute of Mental Health)', city: 'Bangalore', state: 'Karnataka', lat: 12.9429, lng: 77.5967, phone: '+91-80-26995000', type: 'Government' },
    { id: 17, name: 'Cadabams Rehabilitation Centre', city: 'Bangalore', state: 'Karnataka', lat: 12.9716, lng: 77.5946, phone: '+91-97414-76476', type: 'Private' },
    { id: 18, name: 'Athma Rehabilitation Centre', city: 'Bangalore', state: 'Karnataka', lat: 13.0358, lng: 77.5970, phone: '+91-80-23412345', type: 'Private' },
    { id: 19, name: 'TTK Hospital De-addiction Centre', city: 'Chennai', state: 'Tamil Nadu', lat: 13.0569, lng: 80.2425, phone: '+91-44-28154555', type: 'Private' },
    { id: 20, name: 'Institute of Mental Health', city: 'Chennai', state: 'Tamil Nadu', lat: 13.0475, lng: 80.2584, phone: '+91-44-25361010', type: 'Government' },
    { id: 21, name: 'Abhaya De-addiction Centre', city: 'Hyderabad', state: 'Telangana', lat: 17.3850, lng: 78.4867, phone: '+91-40-23456789', type: 'NGO' },
    { id: 22, name: 'Hope Trust', city: 'Hyderabad', state: 'Telangana', lat: 17.4485, lng: 78.3908, phone: '+91-40-27156283', type: 'NGO' },
    { id: 23, name: 'Mental Health Centre', city: 'Thiruvananthapuram', state: 'Kerala', lat: 8.5241, lng: 76.9366, phone: '+91-471-2447137', type: 'Government' },
    { id: 24, name: 'Seva Bharti De-addiction Centre', city: 'Kolkata', state: 'West Bengal', lat: 22.5726, lng: 88.3639, phone: '+91-33-22876543', type: 'NGO' },
    { id: 25, name: 'AMRI Hospital De-addiction Unit', city: 'Kolkata', state: 'West Bengal', lat: 22.5414, lng: 88.3426, phone: '+91-33-66800000', type: 'Private' },
    { id: 26, name: 'Government Psychiatric Hospital', city: 'Kolkata', state: 'West Bengal', lat: 22.5355, lng: 88.3565, phone: '+91-33-23343456', type: 'Government' },
    { id: 27, name: 'Central Institute of Psychiatry', city: 'Ranchi', state: 'Jharkhand', lat: 23.3441, lng: 85.3096, phone: '+91-651-2451070', type: 'Government' },
    { id: 28, name: 'Nasha Mukti Kendra Patna', city: 'Patna', state: 'Bihar', lat: 25.5941, lng: 85.1376, phone: '+91-612-2234567', type: 'NGO' },
    { id: 29, name: 'Manodarpan De-addiction Centre', city: 'Bhopal', state: 'Madhya Pradesh', lat: 23.2599, lng: 77.4126, phone: '+91-755-2578901', type: 'Government' },
    { id: 30, name: 'Nasha Mukti Kendra Indore', city: 'Indore', state: 'Madhya Pradesh', lat: 22.7196, lng: 75.8577, phone: '+91-731-2567890', type: 'Private' },
    { id: 31, name: 'Anand Rehabilitation Centre', city: 'Nagpur', state: 'Maharashtra', lat: 21.1458, lng: 79.0882, phone: '+91-712-2345678', type: 'NGO' },
    { id: 32, name: 'RIMS De-addiction Centre', city: 'Raipur', state: 'Chhattisgarh', lat: 21.2514, lng: 81.6296, phone: '+91-771-2234567', type: 'Government' },
    { id: 33, name: 'Helping Hands De-addiction Centre', city: 'Guwahati', state: 'Assam', lat: 26.1445, lng: 91.7362, phone: '+91-361-2234567', type: 'NGO' },
    { id: 34, name: 'LGBRIMH De-addiction Unit', city: 'Tezpur', state: 'Assam', lat: 26.6339, lng: 92.8000, phone: '+91-3712-231081', type: 'Government' },
    { id: 35, name: 'Shillong Mental Health Institute', city: 'Shillong', state: 'Meghalaya', lat: 25.5788, lng: 91.8933, phone: '+91-364-2223456', type: 'Government' },
    { id: 36, name: 'Saathi De-addiction Centre', city: 'Jaipur', state: 'Rajasthan', lat: 26.9124, lng: 75.7873, phone: '+91-141-2234567', type: 'NGO' },
    { id: 37, name: 'SMS Hospital Psychiatry', city: 'Jaipur', state: 'Rajasthan', lat: 26.9036, lng: 75.7817, phone: '+91-141-2518121', type: 'Government' },
    { id: 38, name: 'Life Line Foundation', city: 'Lucknow', state: 'Uttar Pradesh', lat: 26.8467, lng: 80.9462, phone: '+91-522-4040404', type: 'Private' },
    { id: 39, name: 'King George Medical University', city: 'Lucknow', state: 'Uttar Pradesh', lat: 26.8597, lng: 80.9349, phone: '+91-522-2257450', type: 'Government' },
    { id: 40, name: 'Aasra Wellness Centre', city: 'Surat', state: 'Gujarat', lat: 21.1702, lng: 72.8311, phone: '+91-261-2234567', type: 'Private' }
  ];

  return (
    <div className="relative w-full min-h-screen overflow-auto bg-gradient-to-br from-blue-400 via-purple-400 to-purple-600">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="fixed rounded-full bg-white opacity-40 pointer-events-none"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animation: `float ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`
          }}
        />
      ))}

      <div className="relative z-10 pb-24">
        <div className="pt-8 pb-6 px-6">
          <div className="flex items-center gap-4">
            <button 
              onClick={onBack}
              className="w-10 h-10 rounded-full bg-white bg-opacity-20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-opacity-30 transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                <span className="text-3xl animate-pulse">🚨</span>
                Emergency Help
              </h1>
              <p className="text-white text-sm opacity-90">You are not alone. Support is here.</p>
            </div>
          </div>
        </div>

        <div className="mx-6 mb-6">
          <div className="bg-red-500 bg-opacity-30 backdrop-blur-md rounded-3xl p-6 shadow-lg border-2 border-red-400 border-opacity-50">
            <div className="flex items-start gap-3">
              <div className="text-4xl animate-bounce">⚠️</div>
              <div>
                <h3 className="text-white text-xl font-bold mb-2">Immediate Support</h3>
                <p className="text-white text-base leading-relaxed">
                  If you feel unsafe or overwhelmed, please reach out to someone right now. You don't have to face this alone.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-5 shadow-lg border border-white border-opacity-30">
            <h3 className="text-white text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">📞</span>
              Helpline Numbers
            </h3>
            
            <div className="space-y-3">
              {emergencyContacts.map((contact, idx) => (
                <a
                  key={idx}
                  href={contact.tel}
                  className="flex items-center justify-between p-4 bg-white bg-opacity-20 rounded-2xl border border-white border-opacity-30 hover:bg-opacity-30 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">{contact.icon}</div>
                    <div>
                      <h4 className="text-white font-semibold">{contact.name}</h4>
                      <p className="text-white text-sm opacity-90">{contact.number}</p>
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                      <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/>
                    </svg>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-5 shadow-lg border border-white border-opacity-30">
            <h3 className="text-white text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">⚡</span>
              Quick Actions
            </h3>
            
            <div className="space-y-3">
              {quickActions.map((action, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAction(action.action)}
                  className="w-full flex items-center gap-3 p-4 bg-white bg-opacity-20 rounded-2xl border border-white border-opacity-30 hover:bg-opacity-30 transition-all group"
                >
                  <div className="text-3xl">{action.icon}</div>
                  <span className="text-white font-semibold flex-1 text-left">{action.title}</span>
                  <ChevronRight className="w-5 h-5 text-white opacity-60 group-hover:opacity-100 transition-all" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-3xl p-5 shadow-lg border border-white border-opacity-30">
            <h3 className="text-white text-lg font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">📍</span>
              Nearby Rehabilitation Support
            </h3>
            
            <button 
              onClick={() => setShowMap(true)}
              className="w-full flex items-center justify-between p-4 bg-white bg-opacity-20 rounded-2xl border border-white border-opacity-30 hover:bg-opacity-30 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                </div>
                <div className="text-left">
                  <span className="text-white font-semibold block">Find Rehab Centers Near You</span>
                  <span className="text-white text-sm opacity-80">{rehabCenters.length} centers across India</span>
                </div>
              </div>
              <span className="text-white text-sm opacity-80 px-3 py-1 bg-white bg-opacity-20 rounded-full">Open Map</span>
            </button>
          </div>
        </div>

        <div className="mx-6 mb-6">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-5 shadow-lg border border-white border-opacity-30">
            <div className="flex items-start gap-3">
              <div className="text-2xl">💙</div>
              <div>
                <h4 className="text-white font-semibold mb-2">Remember</h4>
                <ul className="text-white text-sm opacity-90 space-y-2">
                  <li>• Your life matters and people care about you</li>
                  <li>• Recovery is possible and you deserve support</li>
                  <li>• Reaching out is a sign of strength, not weakness</li>
                  <li>• Crisis feelings are temporary - help is available</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-6 mb-6">
          <button 
            onClick={onBack}
            className="w-full bg-white bg-opacity-20 backdrop-blur-md rounded-full p-4 shadow-lg border border-white border-opacity-30 hover:bg-opacity-30 transition-all"
          >
            <span className="text-white text-lg font-semibold">Back to Home</span>
          </button>
        </div>

        <div className="fixed bottom-24 right-6 z-30">
          <button 
            onClick={() => {
              try {
                window.location.href = 'tel:14416';
              } catch (e) {
                window.open('tel:14416');
              }
            }}
            className="relative w-20 h-20 rounded-full bg-red-600 shadow-2xl flex items-center justify-center text-white hover:scale-110 transition-transform border-4 border-white"
          >
            <span className="text-2xl font-bold">SOS</span>
            <span className="absolute -top-1 -right-1 w-6 h-6 bg-yellow-400 rounded-full animate-ping"></span>
          </button>
        </div>
      </div>

      {/* Map Modal */}
      {showMap && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-0 md:p-4">
          <div className="w-full h-screen md:h-[90vh] max-w-full md:max-w-6xl bg-white rounded-t-3xl md:rounded-3xl shadow-2xl flex flex-col md:flex-row overflow-hidden">
            <div className="md:w-96 w-full bg-gray-50 overflow-y-auto border-b md:border-b-0 md:border-r border-gray-200">
              <div className="p-4 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold">Rehabilitation Centers</h3>
                  <p className="text-sm text-gray-600">Click a center to view details and get directions</p>
                </div>
                <button onClick={() => { setShowMap(false); setSelectedCenter(null); }} className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 space-y-3">
                {Object.entries(rehabCenters.reduce((acc, c) => {
                  (acc[c.state] = acc[c.state] || []).push(c);
                  return acc;
                }, {})).map(([state, centers]) => (
                  <div key={state} className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">{state} ({centers.length})</h4>
                    <div className="space-y-2">
                      {centers.sort((a,b) => a.city.localeCompare(b.city)).map(center => (
                        <button
                          key={center.id}
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            console.debug('Rehab center clicked -> open parent detail', center.id, center.name);
                            setSelectedCenter(center);
                            // inform parent to open full-screen rehab detail and close the modal
                            onOpenCenter(center);
                            setTimeout(() => setShowMap(false), 0);
                          }}
                          className={`w-full text-left p-3 rounded-xl transition-all ${selectedCenter?.id === center.id ? 'bg-blue-500 text-white' : 'bg-white hover:bg-gray-100 border border-gray-200'}`}>
                          <div className="flex items-start gap-3">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${selectedCenter?.id === center.id ? 'bg-white bg-opacity-20' : 'bg-blue-100'}`}>
                              <MapPin className={`w-5 h-5 ${selectedCenter?.id === center.id ? 'text-white' : 'text-blue-600'}`} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h5 className={`font-semibold mb-1 ${selectedCenter?.id === center.id ? 'text-white' : 'text-gray-800'}`}>{center.name}</h5>
                              <p className={`text-sm mb-1 ${selectedCenter?.id === center.id ? 'text-white opacity-90' : 'text-gray-600'}`}>{center.city}</p>
                              <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${selectedCenter?.id === center.id ? 'bg-white bg-opacity-20 text-white' : center.type === 'Government' ? 'bg-green-100 text-green-800' : center.type === 'NGO' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'}`}>{center.type}</span>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-1 relative bg-white p-4 overflow-auto min-h-0">
              <div className="h-full">
                {/* Simple Map placeholder: we link to Google Maps for directions */}
                <div className="mb-4">
                  <h4 className="text-lg font-bold">Map & Details</h4>
                  <p className="text-sm text-gray-600">Select a center on the left to view details. Use "Get Directions" to open Google Maps.</p>
                </div>

                {selectedCenter ? (
                  <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-4 rounded-lg text-white">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-3 gap-3">
                      <div>
                        <h5 className="text-xl font-bold">{selectedCenter.name}</h5>
                        <p className="text-sm opacity-90">{selectedCenter.city}, {selectedCenter.state}</p>
                      </div>
                      <div className="flex w-full md:w-auto flex-col md:flex-row items-stretch md:items-center gap-3">
                        <a href={`tel:${selectedCenter.phone}`} className="w-full md:w-auto text-center px-4 py-3 bg-white text-blue-600 rounded-full flex items-center justify-center gap-2">
                          <Phone className="w-4 h-4" />
                          <span className="text-sm">Call</span>
                        </a>
                        <button onClick={() => { window.open(`https://www.google.com/maps/dir/?api=1&destination=${selectedCenter.lat},${selectedCenter.lng}`, '_blank'); }} className="w-full md:w-auto px-4 py-3 bg-white text-blue-600 rounded-full flex items-center justify-center gap-2">
                          <Navigation className="w-4 h-4" />
                          <span className="text-sm">Get Directions</span>
                        </button>
                      </div>
                    </div>
                    <div className="mt-2">
                      <p className="text-sm opacity-90">Phone: {selectedCenter.phone}</p>
                      <p className="text-sm opacity-90">Type: {selectedCenter.type}</p>
                    </div>
                  </div>
                ) : (
                  <div className="h-full flex items-center justify-center text-gray-400">
                    <div className="text-center">
                      <div className="text-6xl">📍</div>
                      <p className="mt-3">No center selected. Choose one from the list.</p>
                    </div>
                  </div>
                )}

              
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`...`}</style>
    </div>
  );
}

export default EmergencyHelpScreen;
