// printf et format de System.out, à la manière de java.util.Formatter.
//
// Pris en charge : %s, %d, %f, %b, %c, %n, %%, avec largeur, précision et les
// drapeaux - 0 + espace et la virgule. Les autres conversions sont confiées à
// TeaVM. Comme le JDK, %.1f arrondit au plus proche, la moitié vers le haut,
// en partant de l'écriture de Double.toString : 0.25 donne 0.3.
final class __ProgimFormat {
    private __ProgimFormat() {
    }

    private static String javaName(Object arg) {
        if (arg instanceof String) {
            return "java.lang.String";
        } else if (arg instanceof java.lang.Integer) {
            return "java.lang.Integer";
        } else if (arg instanceof java.lang.Double) {
            return "java.lang.Double";
        } else if (arg instanceof Long) {
            return "java.lang.Long";
        } else if (arg instanceof Float) {
            return "java.lang.Float";
        } else if (arg instanceof Boolean) {
            return "java.lang.Boolean";
        } else if (arg instanceof Character) {
            return "java.lang.Character";
        } else if (arg instanceof Short) {
            return "java.lang.Short";
        } else if (arg instanceof Byte) {
            return "java.lang.Byte";
        }
        return "java.lang.Object";
    }

    private static __ProgimFormatException conversionError(char conversion, Object arg) {
        return new __ProgimFormatException("java.util.IllegalFormatConversionException",
                conversion + " != " + javaName(arg));
    }

    // Écrit dans out au fil de la lecture : comme le JDK, ce qui précède une
    // erreur de format est affiché avant l'exception
    static void apply(String format, Object[] args, StringBuilder out) {
        if (args == null) {
            args = new Object[] { null };
        }
        int length = format.length();
        int nextArg = 0;
        int lastArg = -1;
        int i = 0;
        while (i < length) {
            char c = format.charAt(i);
            if (c != '%') {
                out.append(c);
                i = i + 1;
                continue;
            }
            int start = i;
            i = i + 1;

            // Indice explicite : %2$s
            int index = -1;
            int j = i;
            while (j < length && Character.isDigit(format.charAt(j))) {
                j = j + 1;
            }
            if (j > i && j < length && format.charAt(j) == '$') {
                index = java.lang.Integer.parseInt(format.substring(i, j)) - 1;
                i = j + 1;
            }

            String flags = "";
            while (i < length && "-#+ 0,(<".indexOf(format.charAt(i)) >= 0) {
                flags = flags + format.charAt(i);
                i = i + 1;
            }

            int width = -1;
            j = i;
            while (i < length && Character.isDigit(format.charAt(i))) {
                i = i + 1;
            }
            if (i > j) {
                width = java.lang.Integer.parseInt(format.substring(j, i));
            }

            int precision = -1;
            if (i < length && format.charAt(i) == '.') {
                i = i + 1;
                j = i;
                while (i < length && Character.isDigit(format.charAt(i))) {
                    i = i + 1;
                }
                if (i == j) {
                    throw new __ProgimFormatException("java.util.UnknownFormatConversionException",
                            "Conversion = '.'");
                }
                precision = java.lang.Integer.parseInt(format.substring(j, i));
            }

            if (i >= length) {
                throw new __ProgimFormatException("java.util.UnknownFormatConversionException",
                        "Conversion = '%'");
            }
            char conversion = format.charAt(i);
            i = i + 1;
            String specifier = format.substring(start, i);

            if (conversion == 'n') {
                out.append('\n');
                continue;
            }
            if (conversion == '%') {
                out.append(pad("%", width, flags.indexOf('-') >= 0));
                continue;
            }

            int argIndex;
            if (flags.indexOf('<') >= 0) {
                argIndex = lastArg;
            } else if (index >= 0) {
                argIndex = index;
            } else {
                argIndex = nextArg;
                nextArg = nextArg + 1;
            }
            if (argIndex < 0 || argIndex >= args.length) {
                throw new __ProgimFormatException("java.util.MissingFormatArgumentException",
                        "Format specifier '" + specifier + "'");
            }
            lastArg = argIndex;
            Object arg = args[argIndex];
            boolean upper = Character.isUpperCase(conversion);
            char lower = Character.toLowerCase(conversion);
            boolean left = flags.indexOf('-') >= 0;
            String text;

            if (lower == 's') {
                text = String.valueOf(arg);
                if (precision >= 0 && precision < text.length()) {
                    text = text.substring(0, precision);
                }
                text = pad(text, width, left);
            } else if (lower == 'b') {
                text = String.valueOf(arg == null ? false : (arg instanceof Boolean ? arg : true));
                if (precision >= 0 && precision < text.length()) {
                    text = text.substring(0, precision);
                }
                text = pad(text, width, left);
            } else if (conversion == 'd') {
                long value;
                if (arg instanceof java.lang.Integer || arg instanceof Long
                        || arg instanceof Short || arg instanceof Byte) {
                    value = ((Number) arg).longValue();
                } else if (arg == null) {
                    text = pad("null", width, left);
                    out.append(text);
                    continue;
                } else {
                    throw conversionError(conversion, arg);
                }
                boolean negative = value < 0;
                String digits = negative ? Long.toString(value).substring(1) : Long.toString(value);
                if (flags.indexOf(',') >= 0) {
                    digits = group(digits);
                }
                text = number(negative, digits, width, flags);
            } else if (conversion == 'f') {
                double value;
                if (arg instanceof java.lang.Double || arg instanceof Float) {
                    value = ((Number) arg).doubleValue();
                } else if (arg == null) {
                    // Comme le JDK : la précision coupe le texte, %.1f donne n
                    text = precision >= 0 && precision < 4 ? "null".substring(0, precision) : "null";
                    out.append(pad(text, width, left));
                    continue;
                } else {
                    throw conversionError(conversion, arg);
                }
                if (value != value || value == java.lang.Double.POSITIVE_INFINITY
                        || value == java.lang.Double.NEGATIVE_INFINITY) {
                    String sign = value < 0 ? "-" : (value != value ? "" : sign(flags));
                    text = pad(sign + (value != value ? "NaN" : "Infinity"), width, left);
                } else {
                    boolean negative = value < 0 || (value == 0 && 1 / value < 0);
                    String digits = fixed(Math.abs(value), precision < 0 ? 6 : precision);
                    if (flags.indexOf(',') >= 0) {
                        int point = digits.indexOf('.');
                        String integer = point < 0 ? digits : digits.substring(0, point);
                        digits = group(integer) + (point < 0 ? "" : digits.substring(point));
                    }
                    text = number(negative, digits, width, flags);
                }
            } else if ("hoxegatc".indexOf(lower) < 0) {
                throw new __ProgimFormatException("java.util.UnknownFormatConversionException",
                        "Conversion = '" + conversion + "'");
            } else {
                // Conversion rare : on laisse TeaVM s'en charger
                text = java.lang.String.format(
                        "%" + flags.replace("<", "") + (width >= 0 ? width : "")
                                + (precision >= 0 ? "." + precision : "") + conversion,
                        arg);
            }
            if (upper && lower != 'd') {
                text = text.toUpperCase();
            }
            out.append(text);
        }
    }

    private static String sign(String flags) {
        if (flags.indexOf('+') >= 0) {
            return "+";
        }
        if (flags.indexOf(' ') >= 0) {
            return " ";
        }
        return "";
    }

    private static String number(boolean negative, String digits, int width, String flags) {
        String sign = negative ? "-" : sign(flags);
        if (flags.indexOf('0') >= 0 && width > 0) {
            StringBuilder zeros = new StringBuilder();
            while (sign.length() + zeros.length() + digits.length() < width) {
                zeros.append('0');
            }
            return sign + zeros + digits;
        }
        return pad(sign + digits, width, flags.indexOf('-') >= 0);
    }

    private static String pad(String text, int width, boolean left) {
        if (width <= text.length()) {
            return text;
        }
        StringBuilder spaces = new StringBuilder();
        while (spaces.length() + text.length() < width) {
            spaces.append(' ');
        }
        return left ? text + spaces : spaces + text;
    }

    private static String group(String digits) {
        StringBuilder out = new StringBuilder();
        int first = digits.length() % 3;
        for (int k = 0; k < digits.length(); k++) {
            if (k > 0 && (k - first) % 3 == 0) {
                out.append(',');
            }
            out.append(digits.charAt(k));
        }
        return out.toString();
    }

    // Écrit value (positive) avec precision décimales, arrondi la moitié vers
    // le haut sur les chiffres de Double.toString
    static String fixed(double value, int precision) {
        String s = java.lang.Double.toString(value);
        int exponent = 0;
        int e = s.indexOf('E');
        if (e >= 0) {
            exponent = java.lang.Integer.parseInt(s.substring(e + 1));
            s = s.substring(0, e);
        }
        int dot = s.indexOf('.');
        StringBuilder digits = new StringBuilder(s.substring(0, dot) + s.substring(dot + 1));
        int point = dot + exponent;
        while (point < 1) {
            digits.insert(0, '0');
            point = point + 1;
        }
        int keep = point + precision;
        while (digits.length() < keep + 1) {
            digits.append('0');
        }
        boolean up = digits.charAt(keep) >= '5';
        char[] kept = digits.substring(0, keep).toCharArray();
        if (up) {
            int k = keep - 1;
            while (k >= 0 && kept[k] == '9') {
                kept[k] = '0';
                k = k - 1;
            }
            if (k >= 0) {
                kept[k] = (char) (kept[k] + 1);
            } else {
                kept = ("1" + new String(kept)).toCharArray();
                point = point + 1;
            }
        }
        String integer = new String(kept, 0, point);
        int z = 0;
        while (z < integer.length() - 1 && integer.charAt(z) == '0') {
            z = z + 1;
        }
        integer = integer.substring(z);
        return precision == 0 ? integer : integer + "." + new String(kept, point, precision);
    }
}
