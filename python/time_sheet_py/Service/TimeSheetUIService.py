import traceback

import psycopg2
from Configuration.Configure import get_pgsql_db_connection
from Configuration.LogConfig import get_default_log_setup


logger = get_default_log_setup()

try:
    pg_conn = psycopg2.connect(get_pgsql_db_connection())
except (Exception, psycopg2.DatabaseError) as error:
    logger.error('cause: %s', traceback.format_exc())


