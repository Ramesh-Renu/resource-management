# import configparser
from configparser import ConfigParser
from pymongo import MongoClient

config = ConfigParser()
config.read('Configuration/config.ini')


def get_db_connection():
    CONNECTION_STRING = config.get('DEV_MONGO', 'db_uri')
    client = MongoClient(CONNECTION_STRING)
    return client.TimeSheet


def get_xl_file_path():
    return config.get('FILE_PATH', 'xl_path')


def get_pgsql_db_connection():
    db = {}
    if config.has_section('DEV_PGSQL'):
        params = config.items('DEV_PGSQL')
        for param in params:
            db[param[0]] = param[1]
    else:
        raise Exception('Section DEV_PGSQL not found in the config.ini file')
    return db


def get_security_key():
    return config.get('CRYPT_KEY', 'key')
