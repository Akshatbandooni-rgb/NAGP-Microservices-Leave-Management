import { NodeSDK } from '@opentelemetry/sdk-node'
import { getNodeAutoInstrumentations } from '@opentelemetry/auto-instrumentations-node'
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http'
import { config } from '../config'

export function setupTelemetry(): void {
  if (!config.otelExporterOtlpEndpoint) {
    return
  }

  const traceExporter = new OTLPTraceExporter({
    url: config.otelExporterOtlpEndpoint
  })

  const sdk = new NodeSDK({
    traceExporter,
    instrumentations: [getNodeAutoInstrumentations()]
  })

  void sdk.start()
}
