import logging
import sys

formatter = logging.Formatter('%(asctime)s | %(levelname)s | %(message)s')


def get_default_log_setup(file: str):
    logger = logging.getLogger()
    logger.setLevel(logging.INFO)

    logger.addHandler(set_file_handler(file))
    logger.addHandler(set_std_out_handler())
    return logger


def set_std_out_handler():
    stdout_handler = logging.StreamHandler(sys.stdout)
    stdout_handler.setLevel(logging.DEBUG)
    stdout_handler.setFormatter(formatter)
    return stdout_handler


def set_file_handler(log: str):
    file_handler = logging.FileHandler(log)
    file_handler.setLevel(logging.INFO)
    file_handler.setFormatter(formatter)
    return file_handler
