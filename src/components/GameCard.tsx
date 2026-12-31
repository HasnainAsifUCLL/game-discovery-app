import { Card } from './primitives/Card';
import { Text } from './primitives/Text';
import { Badge } from './primitives/Badge';
import { Row } from './primitives/Row';
import { Stack } from './primitives/Stack';
import { GameHero } from './GameHero';
import { Game } from '../types/game';
import { useColors } from '../hooks/useColors';
import { useTranslation } from '../hooks/useTranslation';
import { getDescription } from '../utils/gameText';

interface GameCardProps {
  game: Game;
  onPress?: () => void;
  showDetails?: boolean;
  imageMaxHeight?: number;
  reason?: string;
}

/** Shows a game with its image, genres and title over the image and, when showDetails is on, the short description and platforms. With onPress the card opens the detail screen (Story_030, Story_032, Story_038, Story_040). */
export function GameCard({ game, onPress, showDetails = true, imageMaxHeight, reason }: GameCardProps) {
  const colors = useColors();
  const { t, language } = useTranslation();
  return (
    <Card flush onPress={onPress} accessibilityLabel={t('game.open', { title: game.title, pegi: game.pegi, hours: game.playtimeHours })}>
      <GameHero title={game.title} genres={game.genres} imageUrl={game.imageUrl} imageMaxHeight={imageMaxHeight} reason={reason} />
      <Stack gap="md" padding="md">
        {showDetails && <Text color={colors.muted} numberOfLines={4}>{getDescription(game, language)}</Text>}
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
