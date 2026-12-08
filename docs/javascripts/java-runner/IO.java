// Remplace java.lang.IO du JDK 25, voir java-runner.js.
//
// Une classe du même paquet que Main masque celle de java.lang : le code de la
// personne n'est pas modifié. Les lignes lues viennent de la zone Entrée et
// sont réaffichées après la question, comme dans un terminal.
final class IO {
    private static String[] input = new String[0];
    private static int next = 0;

    private IO() {
    }

    static void setInput(String[] lines) {
        input = lines;
        next = 0;
    }

    public static void print(Object obj) {
        System.out.print(obj);
    }

    public static void println(Object obj) {
        System.out.println(obj);
    }

    public static void println() {
        System.out.println();
    }

    public static String readln(String prompt) {
        System.out.print(prompt);
        return readln();
    }

    public static String readln() {
        if (next >= input.length) {
            // Reconnu par java-runner-worker.js
            throw new IllegalStateException("__PROGIM_NEED_INPUT__");
        }
        String line = input[next];
        next = next + 1;
        System.out.println(line);
        return line;
    }
}
