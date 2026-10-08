---
title: Python logging to remote devices using Matrix / Element
slug: 2021-04-11-Python-Remote-Logging
description: "Sometimes it is useful to send (logging) information from the machine running your code to a remote device. Matrix and Element provide an easy, encrypted and cross-platform way to do this!"
createdAt: 2021-04-11
image: ./assets/notifications.png
authors:
  - a-nau
---

*Cover image: [Image](https://pixabay.com/illustrations/email-newsletter-marketing-online-3249062/) by [ribkhan](https://pixabay.com/users/ribkhan-380399/)*

Sometimes it is useful to be able to send (logging) information to another remote device from the machine that is running your code. For example you might want to notify yourself

- that your code finished running
- that an error occurred and you need to check it
- about the progress, since you're excited about results
- ...

Using  [Matrix](https://matrix.org/) and [Element](https://element.io/) is a good choice here, I think. You can easily [create an account](https://app.element.io/#/register) by only providing a name and a password - no other information required. Since Element is [cross-platform](https://element.io/get-started) (i.e. Web, Android, iOS, macOS, Windows & Linux), you can send and retrieve [encrypted](https://element.io/features) messages from and to anywhere.

To be able to use Matrix from within Python, we need two things:

- your account credentials a.k.a. token 
  - [create your account](https://app.element.io/#/register) and 
  - [retrieve your token](https://webapps.stackexchange.com/questions/131056/how-to-get-an-access-token-for-element-riot-matrix/138497#138497)
- the room id of a (public or private) room that you want to send your messages to
  - create a room (`Rooms` → `Add room`) and 
  - retrieve its id (`room settings` → `Advanced` → `Internal room ID`)

Then you can use the following code

```python title="matrix_remote_device_logging.py"
import os
from matrix_client.api import MatrixHttpApi

# You should not save your token (i.e. credentials) to Git - keep them private!
matrix_token = os.getenv('MATRIX_TOKEN', default="your_long_cryptic_token")
# Whether you want to share the room id or not depends on your application
matrix_room_id = os.getenv('MATRIX_ROOM_ID', default="!MATRIX_ROOM_ID:matrix.org")


def send_message_matrix(message, token=matrix_token, room=matrix_room_id, server='https://matrix.org'):
    try:
        matrix = MatrixHttpApi(server, token=token)
        response = matrix.send_message(room, message)
    except Exception as e:
        print(f"Matrix error: {e}")


if __name__ == '__main__':
    send_message_matrix("#" * 20 + " Testing Matrix " + "#" * 20)
```

([View as gist](https://gist.github.com/a-nau/9a5ffee101e0d935a46571e78aa9ab46))

Note that having your matrix token is equivalent to having your user name and password, thus, you should not publish it anywhere and best you read it from an external source. Also keep the room id private if the messages are only meant for you.

If you know better or other ways for sending quick information across devices from your code, please let me know :)
