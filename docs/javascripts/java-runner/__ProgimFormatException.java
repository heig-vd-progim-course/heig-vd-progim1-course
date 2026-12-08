// Une exception de format qui s'affiche sous le nom de celle du JDK.
//
// TeaVM n'a pas toutes les exceptions de java.util, et leurs messages
// diffèrent. Celles du JDK héritent toutes d'IllegalArgumentException : un
// catch qui vise cette classe les attrape donc aussi.
final class __ProgimFormatException extends IllegalArgumentException {
    private final String javaName;

    __ProgimFormatException(String javaName, String message) {
        super(message);
        this.javaName = javaName;
    }

    @Override
    public String toString() {
        return javaName + ": " + getMessage();
    }
}
