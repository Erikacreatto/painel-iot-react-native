const DEVICE_ID = "seu-id-unico";

export const MQTT_CONFIG = {
  host: 'broker.hivemq.com',
  port: 8884,          // WebSocket seguro (wss)
  path: '/mqtt',
  topicSensor: `iotdemo/${DEVICE_ID}/sensor`,
  topicLedSet: `iotdemo/${DEVICE_ID}/led/set`,
};