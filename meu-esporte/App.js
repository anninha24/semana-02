
import { ScrollView, View, Text, Image, StyleSheet } from 'react-native';

// ─── Dados do Tema ───────────────────────────────────────────
const BASKETBALL = {
  title: 'Basquete',
  year: 'Esporte Mundial',
  rating: '🏀 Top Esporte',
  genre: 'Velocidade · Técnica · Emoção',
  posterUrl:
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-olWNPvrUeN8cJAkw_bgeoXBmM841M3PexA&s',
};

// ─── Conteúdo das Seções ─────────────────────────────────────
const SECTIONS = [
  {
    id: '1',
    icon: '🏀',
    subtitle: 'Sobre o Basquete',
    text:
      'O basquete é um esporte criado em 1891 por James Naismith. O objetivo é marcar pontos acertando a bola dentro da cesta adversária. É um dos esportes mais populares do mundo.',
  },
  {
    id: '2',
    icon: '⭐',
    subtitle: 'Grandes Jogadores',
    text:
      'O esporte possui lendas como Michael Jordan, Kobe Bryant, LeBron James e Stephen Curry. Esses atletas marcaram gerações com habilidade, títulos e jogadas incríveis.',
  },
  {
    id: '3',
    icon: '🔥',
    subtitle: 'NBA',
    text:
      'A NBA é a principal liga de basquete do mundo. Ela reúne os melhores jogadores e equipes, proporcionando partidas emocionantes e milhões de fãs ao redor do planeta.',
  },
];

// ─── Componente Principal ─────────────────────────────────────
export default function App() {
  return (
    <ScrollView
      style={styles.scrollContainer}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* ── Cabeçalho ── */}
      <View style={styles.hero}>
        <Image
          source={{ uri: BASKETBALL.posterUrl }}
          style={styles.posterImage}
          resizeMode="cover"
        />

        <View style={styles.heroOverlay}>
          <Text style={styles.movieTitle}>{BASKETBALL.title}</Text>
          <Text style={styles.movieYear}>{BASKETBALL.year}</Text>
          <Text style={styles.movieGenre}>{BASKETBALL.genre}</Text>

          <View style={styles.ratingBadge}>
            <Text style={styles.ratingText}>{BASKETBALL.rating}</Text>
          </View>
        </View>
      </View>

      {/* ── Cards ── */}
      <View style={styles.sectionsWrapper}>
        {SECTIONS.map((section) => (
          <View key={section.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardIcon}>{section.icon}</Text>
              <Text style={styles.cardSubtitle}>
                {section.subtitle}
              </Text>
            </View>

            <View style={styles.divider} />

            <Text style={styles.cardText}>{section.text}</Text>
          </View>
        ))}
      </View>

      {/* ── Rodapé ── */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Feito por Anninha
        </Text>

        <Text style={styles.footerSub}>
          Semana 02 - Basquete
        </Text>
      </View>
    </ScrollView>
  );
}

// ─── Estilos ──────────────────────────────────────────────────
const styles = StyleSheet.create({
  scrollContainer: {
    flex: 1,
    backgroundColor: '#0B0B0B',
  },

  contentContainer: {
    paddingBottom: 32,
  },

  // ── Hero ──
  hero: {
    height: 380,
    position: 'relative',
  },

  posterImage: {
    width: '100%',
    height: '100%',
  },

  heroOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 24,
    paddingVertical: 28,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },

  movieTitle: {
    fontSize: 36,
    fontWeight: '900',
    color: '#FF7A00',
    letterSpacing: 1.5,
    marginBottom: 4,
  },

  movieYear: {
    fontSize: 14,
    color: '#D0D0D0',
    marginBottom: 6,
    fontWeight: '600',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },

  movieGenre: {
    fontSize: 13,
    color: '#FFFFFF',
    marginBottom: 14,
  },

  ratingBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#FF7A00',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },

  ratingText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  // ── Cards ──
  sectionsWrapper: {
    paddingHorizontal: 20,
    paddingTop: 24,
    gap: 16,
  },

  card: {
    backgroundColor: '#1C1C1C',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
    borderLeftWidth: 4,
    borderLeftColor: '#FF7A00',
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 10,
  },

  cardIcon: {
    fontSize: 22,
  },

  cardSubtitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FF7A00',
    letterSpacing: 0.5,
  },

  divider: {
    height: 1,
    backgroundColor: '#333',
    marginBottom: 12,
  },

  cardText: {
    fontSize: 15,
    lineHeight: 24,
    color: '#E0E0E0',
  },

  // ── Rodapé ──
  footer: {
    marginTop: 32,
    alignItems: 'center',
    paddingBottom: 8,
  },

  footerText: {
    fontSize: 14,
    color: '#FF7A00',
    fontWeight: '600',
    marginBottom: 4,
  },

  footerSub: {
    fontSize: 12,
    color: '#777',
  },
});