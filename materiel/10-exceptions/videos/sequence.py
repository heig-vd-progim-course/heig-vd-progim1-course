"""Video 1 : lire un diagramme de sequence.

    manim -qh sequence.py LireUnDiagrammeDeSequence
"""

from manim import (
    DOWN,
    LEFT,
    RIGHT,
    UP,
    Arrow,
    Create,
    FadeIn,
    FadeOut,
    GrowArrow,
    VGroup,
    Write,
)

from commun import (
    INK,
    MUTED,
    CodePanel,
    Console,
    NarratedScene,
    SequenceDiagram,
    mono,
    sans,
)

PROGRAM = """
public class Main {
    public static double readGrade(String question) {
        return Double.parseDouble(IO.readln(question));
    }

    public static void main(String[] args) {
        double grade = readGrade("Note : ");
        System.out.println("Note acceptée : " + grade);
        System.out.println("Fin du programme");
    }
}
"""

NAMES = ["Java", "main", "readGrade", "Double.parseDouble"]
XS = [0.4, 2.15, 3.9, 5.8]


def left_column(code, console):
    code.to_corner(UP + LEFT, buff=0.35)
    console.next_to(code, DOWN, buff=0.45).align_to(code, LEFT)


class LireUnDiagrammeDeSequence(NarratedScene):
    VIDEO = "sequence"

    def construct(self):
        title = self.title_card("Lire un diagramme de séquence", "ProgIM1 - Séance 10")
        self.say("a01", FadeIn(title))
        self.play(FadeOut(title), run_time=0.5)

        code = CodePanel(PROGRAM)
        console = Console(width=code.panel.width, lines=3, size=12.5, line_height=0.27)
        left_column(code, console)
        self.say("a02", FadeIn(code), FadeIn(console))
        self.play(code.animate.focus(7), run_time=0.4)
        self.wait(0.6)
        self.play(code.animate.focus(2, 3, 4), run_time=0.4)
        self.wait(0.6)
        self.play(code.animate.focus(), run_time=0.3)

        d = SequenceDiagram(NAMES, XS)
        heads = d.heads
        lifes = d.lifelines
        self.say("a03", FadeIn(heads[0]), Create(lifes[0]))
        self.say(
            "a04",
            FadeIn(heads[1:]),
            Create(lifes[1:]),
            run_time=1.5,
        )

        time = Arrow([7.0, 2.4, 0], [7.0, -1.8, 0], color=MUTED, stroke_width=3,
                     buff=0, tip_length=0.2)
        time_label = sans("temps", size=18, color=MUTED).rotate(-1.5708)
        time_label.next_to(time, LEFT, buff=0.08)
        self.say("a05", GrowArrow(time), FadeIn(time_label))
        self.play(FadeOut(time), FadeOut(time_label), run_time=0.4)

        c1 = d.call("Java", "main", "main(args)")
        self.say("a06", Create(c1), code.animate.focus(6))

        c2 = d.call("main", "readGrade", 'readGrade("Note : ")')
        self.say("a07", Create(c2), code.animate.focus(7))

        typed = console.next_line("Note : 4.5")
        c3 = d.call("readGrade", "Double.parseDouble", 'parseDouble("4.5")')
        self.say("a08", FadeIn(typed), Create(c3), code.animate.focus(3))

        v1 = d.value("Double.parseDouble", "readGrade", "4.5")
        self.say("a09", Create(v1))

        v2 = d.value("readGrade", "main", "4.5")
        out1 = console.next_line("Note acceptée : 4.5")
        out2 = console.next_line("Fin du programme")
        self.say("a10", Create(v2), code.animate.focus(8, 9))
        self.play(FadeIn(out1), run_time=0.3)
        self.wait(0.3)
        self.play(FadeIn(out2), run_time=0.3)

        v3 = d.value("main", "Java", "fin du programme")
        self.say("a11", Create(v3), code.animate.focus())

        # Ce qu'il faut retenir : deux fleches, rien d'autre a l'ecran
        everything = VGroup(code, console, d, c1, c2, c3, v1, v2, v3, typed, out1, out2)
        legend_call = VGroup(
            Arrow([-2.5, 0.6, 0], [0.5, 0.6, 0], color="#0B57D0", stroke_width=5, buff=0,
                  tip_length=0.22),
            sans("appel, avec ses arguments", size=30).move_to([3.3, 0.6, 0]),
        )
        demo = SequenceDiagram(["a", "b"], [-2.5, 0.5])
        demo.y = -0.6
        legend_value = demo.value("a", "b", "")
        legend_value[1].set_opacity(0)
        legend_value = VGroup(
            legend_value,
            sans("valeur rendue", size=30).move_to([2.45, -0.6, 0]),
        )
        legend_value[1].align_to(legend_call[1], LEFT)
        self.play(FadeOut(everything), run_time=0.6)
        self.say("a12", FadeIn(legend_call), FadeIn(legend_value))
        self.play(FadeOut(legend_call), FadeOut(legend_value), run_time=0.5)

        # Une question a se poser, video sur pause
        pause = sans("Mettez sur pause", size=44, weight="BOLD")
        question = sans("La personne tape abc. Que peut rendre parseDouble ?",
                        size=32, color=INK)
        group = VGroup(pause, question).arrange(DOWN, buff=0.45).move_to([0, 0.5, 0])
        self.say("a13", FadeIn(group))
        self.wait(1.5)
