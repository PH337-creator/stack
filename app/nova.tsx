import Botao from '@/componentes/Botao'
import styles from '@/constants/styles'
import { Link, useRouter } from 'expo-router'
import { Text, View } from 'react-native'

// função principal da tela
export default function Index() {
const router = useRouter()
    return (
      // buscar o estilo centralizado do arquivo styles.ts
        <View style={[styles.centralizado, { gap: 10 }]}>
            <Text>Tela Inicial</Text>
            <Botao onPress={() => {
                router.push('/')
            }}>
                <Link href="/" style={{ color: '#fff' }}>
                    Tela Nova
                </Link>
            </Botao>
            </View>
    )
}