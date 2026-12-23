/*
    Copyright 2026 Roman Lefler

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU General Public License as published by
    the Free Software Foundation, either version 3 of the License, or
    (at your option) any later version.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
    GNU General Public License for more details.

    You should have received a copy of the GNU General Public License
    along with this program.  If not, see <http://www.gnu.org/licenses/>.
*/

import Clutter from "gi://Clutter";
import GObject from "gi://GObject";
import St from "gi://St";

// St.BoxLayout gained "orientation" in GNOME 48 and "vertical" was
// removed in GNOME 51. Passing a nonexistent property to the constructor
// throws, so pick whichever one this Shell version has.
const hasOrientation =
    // @ts-ignore
    GObject.Object.find_property.call(St.BoxLayout, "orientation") !== null;

/**
 * Returns St.BoxLayout constructor properties for the given direction
 * that work across all supported GNOME Shell versions.
 */
export function boxOrientation(vertical : boolean) : Partial<St.BoxLayout.ConstructorProps> {
    if(hasOrientation) {
        return {
            orientation: vertical ? Clutter.Orientation.VERTICAL : Clutter.Orientation.HORIZONTAL
        } as Partial<St.BoxLayout.ConstructorProps>;
    }
    return { vertical } as Partial<St.BoxLayout.ConstructorProps>;
}
