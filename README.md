# Dropbeat

Dropbeat is a GNOME shell extension that shows a cool card to control your media player. Supports GNOME 46–51.

[![GNOME Extensions](https://img.shields.io/badge/GNOME_Extensions-Install-4A86CF?logo=gnome&logoColor=white)](https://extensions.gnome.org/extension/9019/dropbeat/)
[![Downloads](https://img.shields.io/gnome-extensions/dt/dropbeat%40romanlefler.com?logo=gnome&logoColor=white&label=Downloads)](https://extensions.gnome.org/extension/9019/dropbeat/)
[![GNOME Shell](https://img.shields.io/badge/GNOME_Shell-46--51-4A86CF?logo=gnome&logoColor=white)](https://extensions.gnome.org/extension/9019/dropbeat/)
[![License](https://img.shields.io/github/license/romanlefler/dropbeat?label=License)](https://github.com/romanlefler/dropbeat/blob/master/LICENSE)
[![Languages](https://img.shields.io/badge/Languages-2-blue)](https://github.com/romanlefler/dropbeat/tree/master/po)

![Screenshot](./docs/assets/screenshot.png)

Screenshot uses art from [Magnific](https://www.magnific.com/free-vector/gradient-album-cover-template_49658978.htm).

You can also click the album art to get a fullscreen display window.

![Fullscreen Screenshot](./docs/assets/fullscreen.png)

Screenshot uses art from [Magnific](https://www.magnific.com/free-vector/gradient-album-cover-template_49659001.htm).

GNOME 51 unstable is now supported in the development copy.

## Features

- View album art, track title, and artist name
- Play, pause, skip, and seek with the animated progress bar
- Works with any MPRIS player such as Firefox, Spotify, VLC, etc.
- Click the Album Art to open a fullscreen pop-up
- Configurable global shortcut to toggle open the card
- Enable the progress bar to show progress and seek to position
- Very configurable, check [Settings](./docs/settings.md) for a list of settings

## Requires

ImageMagick (available in pretty much all distros' official repos)

## Installation

### GNOME Extensions

Recommended method, although updates are sometimes delayed.
You still need to make sure your system has ImageMagick installed yourself.
The extension explains how to do this on most distros.

[![Get on GNOME Extensions](./docs/assets/ego.png)](https://extensions.gnome.org/extension/9019/dropbeat/)

### Manual Installation

Guaranteed to be up-to-date, but generally not recommended.
You still need to make sure your system has ImageMagick installed yourself.
The extension explains how to do this on most distros.

```shell
git clone https://github.com/romanlefler/dropbeat.git
cd dropbeat

# Stable branch recommended
git switch stable

make install
```

## Building

Below are various commands to build and test the extension.

Build to `dist/build`:

```shell
make
```

Launch test GNOME shell instance (make sure mutter devkit is installed):

```shell
./debug.sh
```

Install via Makefile:

```shell
make install
```

Create ZIP file:

```shell
make pack
```

## Contributing

Everyone is welcome to contribute via pull requests.

### Translating

Translations are welcome. Read [Translating](./docs/translating.md) for more details.

### Code

Everyone is welcome to contribute code. A few things to keep in mind: 

- If you're going to add features or anything like that it is recommended to make an issue first.
- Please test your contribution using `./debug.sh` before opening a pull request (make sure you have mutter devkit installed).
- Do not put translation changes AND code changes in the same pull request. You can always make multiple.
- Please keep your pull request to one general topic; do not make a bunch of unrelated changes in the same pull request. You can always open multiple.

