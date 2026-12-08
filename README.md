# Painel IoT: sensores no Wokwi integrados a um app React Native

Projeto integrando um ESP32 simulado no Wokwi a um app React Native (Expo + TypeScript) com atualização de dados e controle de atuador em tempo real via MQTT.


## Como funciona
[ESP32 + DHT22 + LED] --MQTT (TCP 1883)--> [broker MQTT] <--MQTT (WebSocket seguro)-- [App React Native]
      Wokwi                                intermediário                                  celular

O sistema simula a coleta de dados ambientais (temperatura e umidade) por meio de um microcontrolador e exibe essas leituras instantaneamente na tela de um smartphone. A comunicação entre o hardware e o aplicativo é realizada utilizando o protocolo **MQTT** (modelo *Publish/Subscribe*), garantindo baixo consumo de banda e entrega imediata das mensagens.

- **Telemetria (ESP32 → app):** temperatura e umidade são publicadas a cada 3 segundos.
- **Comando (app → ESP32):** o botão do app liga e desliga o LED.


| Tópico | Direção | Conteúdo |
| --- | --- | --- |
| `iotdemo/seu-id-unico/sensor` | ESP32 → App | `{"temperature":24.5,"humidity":60.2,"led":false}` |
| `iotdemo/seu-id-unico/led/set` | App → ESP32 | `ON` ou `OFF` |

## Tecnologias Utilizadas

- **Hardware simulado:** ESP32 (no Wokwi), sensor DHT22 e LED
- **Firmware:** Arduino C++ com as bibliotecas `PubSubClient` e `DHT sensor library`
- **Mobile:** React Native com Expo e TypeScript
- **Comunicação:** Biblioteca `paho-mqtt` conectada ao broker público `broker.hivemq.com`

## Demonstração & Simulação no Wokwi

## Simulação no Wokwi

Os arquivos completos do circuito e do firmware (`sketch.ino`, `diagram.json` e `libraries.txt`) estão disponíveis na pasta `wokwi/` deste repositório e podem ser importados diretamente no simulador [Wokwi](https://wokwi.com/).


## Telas do Projeto

| Simulação no Wokwi | Aplicativo Mobile (React Native) |
| :---: | :---: |
| <img src="./screenshots/iot_wokwi.jpg" alt="Circuito no Wokwi" height="420" /> | <img src="./screenshots/iot_app.jpg" alt="Painel no App" height="420" /> |


## Como rodar o app

```bash
npm install
npx expo start
```

Escaneie o QR Code com o app Expo Go (celular na mesma rede Wi-Fi do computador) ou pressione a para abrir no emulador Android.

Antes de rodar, defina um DEVICE_ID único em src/config.ts e use o mesmo identificador no sketch.ino do Wokwi. 


## Estrutura
```text
iot-app/
├── App.tsx              # tela do painel
├── screenshots/         # imagens da simulação e do aplicativo
├── src/
│   ├── config.ts        # broker e tópicos MQTT
│   └── hooks/
│       └── useMqtt.ts   # conexão, assinatura e envio de comandos
└── wokwi/               # sketch.ino, diagram.json e libraries.txt
```
## Observações

- O botão do LED lê o estado confirmado pelo próprio ESP32, e não um estado local do app. Por isso, a interface pode levar até 3 segundos para refletir o comando.
- Como o broker MQTT é público, o `DEVICE_ID` deve ser único para evitar conflito de mensagens com outros usuários.

---

 Desenvolvido como projeto acadêmico na disciplina de Desenvolvimento Mobile com React Native e IoT.