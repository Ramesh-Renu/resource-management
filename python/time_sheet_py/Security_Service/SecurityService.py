from cryptography.hazmat.backends import default_backend
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from base64 import b64decode
from Configuration.Configure import get_security_key


def decrypt_headers(encrypted_headers):
    # Convert the base64 encoded string to bytes
    encrypted_data = b64decode(encrypted_headers)
    key = get_security_key()
    # Create a cipher object
    cipher = Cipher(algorithms.AES(key.encode('utf-8')), modes.ECB(), backend=default_backend())

    # Create a decryptor object
    decryptor = cipher.decryptor()

    # Decrypt the data
    decrypted_data = decryptor.update(encrypted_data) + decryptor.finalize()
    return decrypted_data.decode('utf-8').rstrip()