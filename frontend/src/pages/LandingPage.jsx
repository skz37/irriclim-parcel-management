import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Leaf, 
  Droplets, 
  CloudRain, 
  BarChart3, 
  ArrowRight, 
  Globe, 
  Shield, 
  Sprout,
  Menu,
  X
} from 'lucide-react';

const LandingPage = () => {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-emerald-500 selection:text-white">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-400 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-200">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-emerald-800 to-teal-600 tracking-tight">
                IrriClim
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#plateforme" className="text-slate-600 hover:text-emerald-600 font-medium transition-colors">Plateforme</a>
              <a href="#fonctionnalites" className="text-slate-600 hover:text-emerald-600 font-medium transition-colors">Fonctionnalités</a>
              <a href="#partenaires" className="text-slate-600 hover:text-emerald-600 font-medium transition-colors">Partenaires</a>
            </div>

            <div className="hidden md:flex items-center gap-4">
              <Link to="/login" className="text-emerald-700 font-bold hover:text-emerald-800 transition-colors px-4 py-2">
                Log In
              </Link>
              <Link to="/register" className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-full font-bold transition-all shadow-lg hover:shadow-emerald-500/30 active:scale-95 flex items-center gap-2">
                Sign In <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Mobile menu button */}
            <button className="md:hidden text-slate-600" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl py-4 flex flex-col items-center gap-4 border-t border-slate-100">
            <a href="#plateforme" onClick={() => setMobileMenuOpen(false)} className="text-slate-600 font-medium">Plateforme</a>
            <a href="#fonctionnalites" onClick={() => setMobileMenuOpen(false)} className="text-slate-600 font-medium">Fonctionnalités</a>
            <a href="#partenaires" onClick={() => setMobileMenuOpen(false)} className="text-slate-600 font-medium">Partenaires</a>
            <div className="flex gap-4 mt-4 w-full px-6">
              <Link to="/login" className="flex-1 text-center border-2 border-emerald-100 text-emerald-700 py-3 rounded-xl font-bold">Log In</Link>
              <Link to="/register" className="flex-1 text-center bg-emerald-600 text-white py-3 rounded-xl font-bold shadow-lg shadow-emerald-200">Sign In</Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] bg-gradient-to-br from-emerald-100/50 to-teal-50/50 rounded-full blur-3xl opacity-50 z-0"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[600px] h-[600px] bg-gradient-to-tr from-cyan-100/40 to-blue-50/40 rounded-full blur-3xl z-0"></div>

        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 text-emerald-700 font-medium text-sm mb-8 border border-emerald-100 shadow-sm animate-fade-in">
              <Sprout className="w-4 h-4" />
              <span>Gérez vos parcelles intelligemment avec IrriClim</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-slate-800 mb-8 leading-[1.1] tracking-tight">
              L'agriculture de demain, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-cyan-500">
                optimisée aujourd'hui.
              </span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 w-3/4 mx-auto leading-relaxed">
              La plateforme centralisée pour la gestion intelligente de vos parcelles agricoles. Surveillez vos cultures, planifiez l'irrigation et anticipez les aléas climatiques grâce à nos modèles d'IA avancés.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/accueil" className="w-full sm:w-auto px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-lg transition-all shadow-[0_8px_30px_rgb(16,185,129,0.3)] hover:shadow-[0_8px_30px_rgb(16,185,129,0.5)] active:scale-95 flex items-center justify-center gap-2 group">
                Accéder au Dashboard
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a href="#plateforme" className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 rounded-xl font-bold text-lg transition-all flex items-center justify-center">
                Découvrir la plateforme
              </a>
            </div>
          </div>
          
          {/* Dashboard Preview Mockup */}
          <div className="mt-20 relative mx-auto max-w-5xl">
            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-2xl blur opacity-30"></div>
            <div className="relative bg-white/80 backdrop-blur-xl border border-white/40 shadow-2xl rounded-2xl overflow-hidden aspect-[16/9] flex items-center justify-center">
               <div className="text-center p-8">
                  <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <BarChart3 className="w-10 h-10 text-emerald-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-700 mb-2">Interface Premium</h3>
                  <p className="text-slate-500">Un tableau de bord unifié pour toutes vos données agricoles.</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section id="partenaires" className="py-16 bg-white border-y border-slate-100">
        <div className="container mx-auto px-6 max-w-7xl">
          <p className="text-center text-sm font-bold text-slate-400 tracking-widest uppercase mb-8">
            Ils font confiance à notre expertise
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Placeholder Logos */}
            <div className="flex items-center gap-2 font-bold text-2xl text-slate-700"><Globe className="w-8 h-8 text-emerald-600" /> AgriTech Corp</div>
            <div className="flex items-center gap-2 font-bold text-2xl text-slate-700"><Shield className="w-8 h-8 text-blue-600" /> MinAgri</div>
            <div className="flex items-center gap-2 font-bold text-2xl text-slate-700"><CloudRain className="w-8 h-8 text-cyan-600" /> MeteoData</div>
            <div className="flex items-center gap-2 font-bold text-2xl text-slate-700"><Leaf className="w-8 h-8 text-green-600" /> BioPartners</div>
          </div>
        </div>
      </section>

      {/* Platform Presentation Section */}
      <section id="plateforme" className="py-24 bg-slate-50">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-sm mb-6">
                Pourquoi IrriClim ?
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-slate-800 mb-6 leading-tight">
                Une vision complète de votre <span className="text-emerald-600">écosystème agricole</span>
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                IrriClim a été conçue pour centraliser les données complexes en informations actionnables. Fini les silos d'information : nos modules communiquent ensemble pour vous offrir des recommandations précises sur l'irrigation et la santé de vos cultures.
              </p>
              <ul className="space-y-4">
                {['Données temps réel', 'Modèles prédictifs climatiques', 'Optimisation des ressources en eau'].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-slate-700 font-medium">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
                      <svg className="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-400 to-cyan-500 rounded-[2rem] transform rotate-3 scale-105 opacity-20 blur-lg"></div>
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl bg-white p-8 border border-white/50 aspect-square flex flex-col justify-center">
                 <div className="flex justify-between items-end mb-8">
                    <div className="h-40 w-16 bg-emerald-100 rounded-t-xl relative"><div className="absolute bottom-0 w-full h-3/4 bg-emerald-500 rounded-t-xl"></div></div>
                    <div className="h-56 w-16 bg-cyan-100 rounded-t-xl relative"><div className="absolute bottom-0 w-full h-1/2 bg-cyan-500 rounded-t-xl"></div></div>
                    <div className="h-48 w-16 bg-teal-100 rounded-t-xl relative"><div className="absolute bottom-0 w-full h-4/5 bg-teal-500 rounded-t-xl"></div></div>
                 </div>
                 <h4 className="text-xl font-bold text-center mt-4">Analyse de Performance</h4>
                 <p className="text-center text-slate-500 mt-2">Suivez le rendement de chaque parcelle</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="fonctionnalites" className="py-24 bg-white relative">
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:linear-gradient(to_bottom,white,transparent)] opacity-50 z-0"></div>
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-black text-slate-800 mb-6">Des modules puissants pour chaque besoin</h2>
            <p className="text-lg text-slate-600">Découvrez les fonctionnalités de base qui font d'IrriClim l'outil indispensable pour la gestion de vos exploitations.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard 
              icon={<Globe className="w-8 h-8 text-emerald-600" />}
              title="Gestion des Parcelles"
              desc="Cartographiez et suivez l'état de chaque parcelle."
              color="emerald"
            />
            <FeatureCard 
              icon={<Leaf className="w-8 h-8 text-teal-600" />}
              title="Suivi des Cultures"
              desc="Analysez le cycle de vie de vos plantations et optimisez les semis."
              color="teal"
            />
            <FeatureCard 
              icon={<CloudRain className="w-8 h-8 text-cyan-600" />}
              title="Météo IA"
              desc="Prévisions hyper-locales alimentées par l'Intelligence Artificielle."
              color="cyan"
            />
            <FeatureCard 
              icon={<Droplets className="w-8 h-8 text-blue-600" />}
              title="Planification Eau"
              desc="Créez des stratégies d'irrigation pour économiser vos ressources."
              color="blue"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-emerald-900"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900 to-teal-800"></div>
        <div className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-0 left-0 -translate-x-1/2 translate-y-1/2 w-96 h-96 bg-cyan-500 rounded-full blur-3xl opacity-20"></div>
        
        <div className="container mx-auto px-6 max-w-4xl relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-8">Prêt à transformer votre agriculture ?</h2>
          <p className="text-xl text-emerald-100 mb-10 w-4/5 mx-auto">Rejoignez la plateforme IrriClim et prenez des décisions basées sur des données fiables et précises.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/register" className="px-8 py-4 bg-white text-emerald-900 rounded-xl font-bold text-lg transition-all hover:bg-emerald-50 w-full sm:w-auto shadow-xl">
              Créer un compte
            </Link>
            <Link to="/accueil" className="px-8 py-4 bg-emerald-800 hover:bg-emerald-700 text-white border border-emerald-600 rounded-xl font-bold text-lg transition-all w-full sm:w-auto">
              Voir la démo
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-400 rounded-lg flex items-center justify-center">
                  <Leaf className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-black text-white tracking-tight">IrriClim</span>
              </div>
              <p className="w-3/4 mb-6">Solution intelligente pour la gestion des parcelles agricoles et l'optimisation des ressources en eau, propulsée par l'IA.</p>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Plateforme</h4>
              <ul className="space-y-2">
                <li><Link to="/parcelles" className="hover:text-emerald-400 transition-colors">Parcelles</Link></li>
                <li><Link to="/cultures" className="hover:text-emerald-400 transition-colors">Cultures</Link></li>
                <li><Link to="/meteo" className="hover:text-emerald-400 transition-colors">Météo IA</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Entreprise</h4>
              <ul className="space-y-2">
                <li><a href="#partenaires" className="hover:text-emerald-400 transition-colors">Partenaires</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Contact</a></li>
                <li><Link to="/compte" className="hover:text-emerald-400 transition-colors">Connexion</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-sm">
            <p>&copy; {new Date().getFullYear()} IrriClim. Tous droits réservés.</p>
            <div className="space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Confidentialité</a>
              <a href="#" className="hover:text-white transition-colors">CGU</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Sub-component for features
const FeatureCard = ({ icon, title, desc, color }) => {
  const colorMap = {
    emerald: 'bg-emerald-50 border-emerald-100 group-hover:border-emerald-300 text-emerald-600',
    teal: 'bg-teal-50 border-teal-100 group-hover:border-teal-300 text-teal-600',
    cyan: 'bg-cyan-50 border-cyan-100 group-hover:border-cyan-300 text-cyan-600',
    blue: 'bg-blue-50 border-blue-100 group-hover:border-blue-300 text-blue-600',
  };

  return (
    <div className={`p-8 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1`}>
      <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 border transition-colors ${colorMap[color]}`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-800 mb-3">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{desc}</p>
    </div>
  );
};

export default LandingPage;
