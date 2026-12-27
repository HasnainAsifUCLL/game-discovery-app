import { Card } from './primitives/Card';
import { Text } from './primitives/Text';
import { Badge } from './primitives/Badge';
import { Row } from './primitives/Row';
import { Stack } from './primitives/Stack';
import { GameImage } from './GameImage';
import { Game } from '../types/game';
import { useColors } from '../hooks/useColors';
import { useTranslation } from '../hooks/useTranslation';

interface GameCardProps {
  game: Game;
  onPress?: () => void;
  showDetails?: boolean;
}

/** Shows a game with its image, genres, title and, when showDetails is on, the short description and platforms. With onPress the card opens the detail screen (Story_038, Story_040, Story_046). */
export function GameCard({ game, onPress, showDetails = true }: GameCardProps) {
  const colors = useColors();
  const { t } = useTranslation();
  return (
    <Card onPress={onPress} accessibilityLabel={t('game.open', { title: game.title, pegi: game.pegi, hours: game.playtimeHours })}>
      <Stack gap="md">
        <GameImage gameId={game.id} title={game.title} imageUrl={game.imageUrl} />
        <Row gap="sm" wrap>
          {game.genres.map((genre) => (
            <Badge key={genre} label={genre} />
          ))}
        </Row>
        <Text size="xl" weight="bold">
          {game.title}
        </Text>
        {showDetails && <Text color={colors.muted} numberOfLines={4}>{game.description}</Text>}
        {showDetails && (
          <Row gap="sm" wrap>
            {game.platforms.map((platform) => (
              <Badge key={platform} label={platform} variant="success" />
            ))}
          </Row>
        )}
        <Row gap="sm" wrap>
          <Badge label={t('game.pegi', { pegi: game.pegi })} variant="warning" />
          <Badge label={t('game.hours', { hours: game.playtimeHours })} variant="success" />
        </Row>
      </Stack>
    </Card>
  );
}
