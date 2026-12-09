import { StyleSheet, Text, View } from 'react-native';
import type { ChefGameState, ChefChallenge } from '@/model/entities/chefGames';
import { ActionButton } from '@/view/components/actionButton';
import { MinigameArtwork } from '@/view/components/minigameArtwork';
import { GameSurface } from '@/view/components/screen';
import { theme } from '@/view/theme';
type Props = { game: ChefGameState; challenge: ChefChallenge; sequence: readonly number[]; showing: boolean; busy: boolean; saved: boolean; message: string; onPlay: (choice: number) => void; onHide: () => void; onRestart: () => void; onBack: () => void; onSave: () => void };
const ingredients = ['Queijo','Tomate','Azeitona','Cogumelo'];
export const ChefGameBoard = ({game, challenge, sequence, showing, busy, saved, message, onPlay, onHide, onRestart, onBack, onSave}: Props) => <GameSurface style={styles.card}>
  <ActionButton label="Voltar à Aventura" variant="outline" disabled={busy} onPress={onBack}/>
  <View style={styles.center}><MinigameArtwork kind={game.mode} size={120}/></View>
  <Text style={styles.title}>{game.mode === 'boss' ? 'Chefão da Fornalha' : 'Chef de Memória'}</Text>
  <Text style={styles.body}>Corações: {game.health}/3</Text>
  <Text style={styles.body}>Fases: {game.round}/5</Text>
  {game.mode === 'boss' && <View style={styles.track}><View style={[styles.fill,{width: `${(5-game.round)*20}%`}]}/></View>}
  {game.finished ? <><Text style={styles.title}>{game.won ? 'Vitória!' : 'Fim da partida. Você pode tentar novamente!'}</Text>{game.won && !saved && <ActionButton label={busy ? 'Salvando...' : 'Receber estrelas'} disabled={busy} onPress={onSave}/>}{(!game.won || game.mistakes > 0) && <ActionButton label="Jogar novamente" disabled={busy} onPress={onRestart}/>}</> : game.mode === 'boss' ? <><Text style={styles.title}>{challenge.prompt}</Text>{challenge.options.map((option,index) => <ActionButton key={option} label={option} onPress={() => onPlay(index)}/>)}</> : showing ? <><Text style={styles.title}>Memorize a ordem</Text><Text style={styles.body}>{sequence.map(i => ingredients[i]).join(' → ')}</Text><ActionButton label="Estou pronto" onPress={onHide}/></> : <><Text style={styles.title}>Repita a sequência: {game.cursor}/{sequence.length}</Text>{ingredients.map((name,index) => <ActionButton key={name} label={name} variant="outline" onPress={() => onPlay(index)}/>)}</>}
  <Text accessibilityLiveRegion="polite" style={styles.body}>{message}</Text>
</GameSurface>;
const styles = StyleSheet.create({card:{backgroundColor:theme.color.surface,padding:theme.space.xl,borderRadius:theme.shape.lg,gap:theme.space.lg},center:{alignItems:'center'},title:{fontFamily:theme.font.display,fontSize:theme.space.xxxl,color:theme.color.onSurface},body:{fontFamily:theme.font.bodyBold,fontSize:theme.space.xl,color:theme.color.onSurface},track:{height:theme.space.lg,backgroundColor:theme.color.surfaceHigh,borderRadius:theme.shape.full,overflow:'hidden'},fill:{height:'100%',backgroundColor:theme.color.error}});
