// The e2e suites read tables the app creates on boot; create them the same way.
import { ClickHouseService } from '../src/modules/processing/clickhouse/clickhouse.service';

// Fork Kaiabi: ClickHouseService.onModuleInit only initializes when
// STORAGE_MODE=clickhouse and, when the connection fails, logs and carries on
// without ClickHouse instead of throwing. This script exists only to create the
// schema, so force the mode on and fail loudly when nothing was connected.
process.env.STORAGE_MODE = 'clickhouse';

const service = new ClickHouseService();

service.onModuleInit().then(
  () => {
    if (!(service as unknown as { client: unknown }).client) {
      console.error(
        '[init-clickhouse-schema] ClickHouse unreachable; schema not created',
      );
      process.exit(1);
    }
    process.exit(0);
  },
  (error: unknown) => {
    console.error(error);
    process.exit(1);
  },
);
