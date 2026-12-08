// Lance Main.main, voir java-runner.js.
//
// Une exception que le programme ne rattrape pas est affichée comme par la
// JVM, sans la pile d'appels, que TeaVM ne fournit pas.
final class __ProgimLauncher {
    private __ProgimLauncher() {
    }

    // Complète les messages que TeaVM ne donne pas : celui de la division
    // entière par zéro, et celui de new RuntimeException(cause), que le JDK
    // tire du texte de la cause
    private static String describe(Throwable e) {
        if (e.getMessage() == null && e instanceof ArithmeticException) {
            return e + ": / by zero";
        }
        if (e.getMessage() == null && e.getCause() != null) {
            return e + ": " + e.getCause();
        }
        return e.toString();
    }

    public static void main(String[] args) {
        IO.setInput(args);
        try {
            Main.main(new String[0]);
        } catch (Throwable e) {
            if (e instanceof IllegalStateException
                    && "__PROGIM_NEED_INPUT__".equals(e.getMessage())) {
                throw (IllegalStateException) e;
            }
            System.err.println("Exception in thread \"main\" " + describe(e));
            Throwable cause = e.getCause();
            while (cause != null && cause != e) {
                System.err.println("Caused by: " + describe(cause));
                e = cause;
                cause = cause.getCause();
            }
            // Reconnu par java-runner-worker.js
            throw new IllegalStateException("__PROGIM_UNCAUGHT__");
        }
    }
}
