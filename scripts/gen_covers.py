"""Gera as capas ilustradas (SVG) dos projetos que não têm print público.
Dados fictícios: só ilustram o tipo de tela, sem informação interna.
Uso: python scripts/gen_covers.py
"""
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "public" / "work"
W, H = 1200, 750
SANS = "Segoe UI, Inter, Arial, sans-serif"
MONO = "Consolas, JetBrains Mono, monospace"


def frame(accent: str, url: str, body: str, bg: str = "#0f1216") -> str:
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">
<defs>
  <radialGradient id="g" cx="80%" cy="0%" r="90%"><stop offset="0" stop-color="{accent}" stop-opacity=".28"/><stop offset="1" stop-color="{accent}" stop-opacity="0"/></radialGradient>
  <linearGradient id="a" x1="0" x2="1"><stop offset="0" stop-color="{accent}"/><stop offset="1" stop-color="{accent}" stop-opacity=".55"/></linearGradient>
</defs>
<rect width="{W}" height="{H}" fill="{bg}"/>
<rect width="{W}" height="{H}" fill="url(#g)"/>
<rect x="0" y="0" width="{W}" height="44" fill="#171b21"/>
<circle cx="26" cy="22" r="7" fill="#ff5f57"/><circle cx="48" cy="22" r="7" fill="#febc2e"/><circle cx="70" cy="22" r="7" fill="#28c840"/>
<rect x="420" y="11" width="360" height="22" rx="11" fill="#0f1216"/>
<text x="600" y="27" font-family="{MONO}" font-size="12" fill="#7d8590" text-anchor="middle">{url}</text>
{body}
</svg>"""


def text(x, y, s, size=16, color="#e6e8eb", weight=400, family=SANS, anchor="start"):
    return f'<text x="{x}" y="{y}" font-family="{family}" font-size="{size}" font-weight="{weight}" fill="{color}" text-anchor="{anchor}">{s}</text>'


def card(x, y, w, h, fill="#161a20", stroke="#262c35", r=14):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" stroke="{stroke}"/>'


def pill(x, y, label, color):
    w = 14 + len(label) * 7.6
    return (f'<rect x="{x}" y="{y}" width="{w}" height="24" rx="12" fill="{color}" fill-opacity=".16" stroke="{color}" stroke-opacity=".5"/>'
            + text(x + w / 2, y + 16.5, label, 12, color, 600, anchor="middle"))


def sidebar(accent, items, active=0):
    s = f'<rect x="0" y="44" width="220" height="{H-44}" fill="#12151a"/>'
    s += f'<rect x="24" y="68" width="34" height="34" rx="9" fill="url(#a)"/>'
    for i, it in enumerate(items):
        y = 140 + i * 46
        if i == active:
            s += f'<rect x="14" y="{y-22}" width="192" height="36" rx="9" fill="{accent}" fill-opacity=".14"/>'
        s += f'<rect x="28" y="{y-10}" width="12" height="12" rx="3" fill="{accent if i == active else "#3a414c"}"/>'
        s += text(52, y, it, 14, "#e6e8eb" if i == active else "#8b949e", 500)
    return s


# ---------- Plataforma de Reembolsos ----------
def reembolsos():
    acc = "#4ea1ff"
    b = sidebar(acc, ["Meus reembolsos", "Novo pedido", "Aprovações", "Pagamentos", "Relatórios"], 0)
    b += text(256, 100, "Meus reembolsos", 26, weight=700)
    b += text(256, 126, "Acompanhe cada pedido do envio ao pagamento", 14, "#8b949e")
    b += f'<rect x="980" y="78" width="190" height="40" rx="10" fill="{acc}"/>' + text(1075, 104, "+ Novo reembolso", 15, "#0b1020", 700, anchor="middle")
    kpis = [("Em análise", "3", "#febc2e"), ("Assinados", "12", acc), ("Pagos no mês", "R$ 4.820", "#3fb950")]
    for i, (l, v, c) in enumerate(kpis):
        x = 256 + i * 308
        b += card(x, 150, 290, 96) + text(x + 22, 186, l, 14, "#8b949e") + text(x + 22, 226, v, 30, c, 700)
    b += card(256, 268, 914, 450)
    cols = [("Pedido", 280), ("Categoria", 430), ("Valor", 600), ("Etapa", 720), ("Status", 960)]
    for l, x in cols:
        b += text(x, 304, l.upper(), 11, "#6e7681", 700)
    rows = [
        ("#1042", "Transporte", "R$ 186,40", "Assinatura DocuSign", ("Assinado", acc)),
        ("#1041", "Alimentação", "R$ 92,00", "Financeiro", ("Em análise", "#febc2e")),
        ("#1039", "Hospedagem", "R$ 640,00", "Pagamento", ("Pago", "#3fb950")),
        ("#1036", "Material", "R$ 58,90", "Pagamento", ("Pago", "#3fb950")),
        ("#1033", "Transporte", "R$ 214,10", "Gestor", ("Em análise", "#febc2e")),
        ("#1030", "Eventos", "R$ 1.120,00", "Pagamento", ("Pago", "#3fb950")),
    ]
    for i, (p, c, v, e, (st, sc)) in enumerate(rows):
        y = 350 + i * 58
        b += f'<line x1="276" x2="1150" y1="{y-30}" y2="{y-30}" stroke="#222831"/>'
        b += text(280, y, p, 15, "#e6e8eb", 600, MONO) + text(430, y, c, 15, "#c9d1d9") + text(600, y, v, 15, "#c9d1d9", 600)
        b += text(720, y, e, 14, "#8b949e") + pill(960, y - 17, st, sc)
    return frame(acc, "reembolsos · plataforma interna", b)


# ---------- Plataforma de Avaliações ----------
def avaliacoes():
    acc = "#b98cff"
    b = sidebar(acc, ["Visão geral", "Municípios", "Escolas", "Turmas", "Gabaritos"], 0)
    b += text(256, 100, "Desempenho por município", 26, weight=700)
    b += text(256, 126, "Avaliação diagnóstica · dados ilustrativos", 14, "#8b949e")
    kpis = [("Alunos acompanhados", "59 mil"), ("Gabaritos processados", "50 mil+"), ("Acerto médio", "64%")]
    for i, (l, v) in enumerate(kpis):
        x = 256 + i * 308
        b += card(x, 150, 290, 96) + text(x + 22, 186, l, 14, "#8b949e") + text(x + 22, 226, v, 30, acc if i < 2 else "#e6e8eb", 700)
    # barras
    b += card(256, 268, 560, 450) + text(280, 306, "Acerto por componente", 16, weight=600)
    bars = [("Leitura", .72), ("Escrita", .61), ("Números", .68), ("Geometria", .49), ("Medidas", .57), ("Dados", .66)]
    for i, (l, v) in enumerate(bars):
        x = 300 + i * 84
        h = int(300 * v)
        b += f'<rect x="{x}" y="{660-h}" width="46" height="{h}" rx="8" fill="url(#a)" fill-opacity="{0.55 + v/2:.2f}"/>'
        b += text(x + 23, 650 - h, f"{int(v*100)}%", 13, "#c9d1d9", 600, anchor="middle")
        b += text(x + 23, 690, l, 12, "#8b949e", anchor="middle")
    # ranking escolas
    b += card(836, 268, 334, 450) + text(860, 306, "Escolas", 16, weight=600)
    for i, (n, v) in enumerate([("Escola A", 81), ("Escola B", 77), ("Escola C", 70), ("Escola D", 66), ("Escola E", 59), ("Escola F", 52)]):
        y = 350 + i * 58
        b += text(860, y, n, 14, "#c9d1d9") + text(1146, y, f"{v}%", 14, acc, 700, anchor="end")
        b += f'<rect x="860" y="{y+10}" width="286" height="6" rx="3" fill="#222831"/><rect x="860" y="{y+10}" width="{int(286*v/100)}" height="6" rx="3" fill="{acc}"/>'
    return frame(acc, "avaliacoes · dashboards", b)


# ---------- APE Talentos (ATS) ----------
def ape():
    acc = "#ff7ab6"
    b = sidebar(acc, ["Vagas", "Candidatos", "Pipeline", "Entrevistas", "Relatórios"], 2)
    b += text(256, 100, "Pipeline · Analista de Dados", 26, weight=700)
    b += text(256, 126, "Fluxo em máquina de estados · tarefas assíncronas com Celery", 14, "#8b949e")
    cols = [("Inscritos", 14, "#8b949e"), ("Triagem", 8, "#febc2e"), ("Entrevista", 4, acc), ("Proposta", 1, "#3fb950")]
    names = ["Ana R.", "Bruno T.", "Carla M.", "Diego S.", "Elisa F.", "Felipe A.", "Gabi L.", "Hugo P."]
    k = 0
    for i, (c, n, col) in enumerate(cols):
        x = 256 + i * 232
        b += card(x, 150, 216, 568, "#12151a")
        b += f'<circle cx="{x+22}" cy="{178}" r="5" fill="{col}"/>' + text(x + 36, 183, c, 15, weight=600) + text(x + 196, 183, str(n), 13, "#8b949e", anchor="end")
        for j in range(min(n, 4 if i < 2 else n)):
            y = 204 + j * 122
            b += card(x + 12, y, 192, 108, "#181c23")
            b += f'<circle cx="{x+38}" cy="{y+30}" r="14" fill="{col}" fill-opacity=".25"/>'
            b += text(x + 38, y + 35, names[k % 8][0], 13, col, 700, anchor="middle")
            b += text(x + 60, y + 35, names[k % 8], 14, weight=600)
            b += f'<rect x="{x+26}" y="{y+56}" width="150" height="7" rx="3.5" fill="#262c35"/><rect x="{x+26}" y="{y+72}" width="104" height="7" rx="3.5" fill="#262c35"/>'
            b += pill(x + 26, y + 84 - 6, ["Python", "SQL", "Power BI", "Excel"][k % 4], col) if False else ""
            k += 1
    return frame(acc, "ape-talentos · ATS interno", b)


# ---------- Ledger em Go ----------
def ledger():
    acc = "#00add8"
    b = card(40, 80, 600, 630, "#0b0e12")
    lines = [
        ("$", "go test -race ./...", acc),
        ("", "ok   ledger/internal/wallet", "#3fb950"),
        ("", "ok   ledger/internal/transfer", "#3fb950"),
        ("", "ok   ledger/internal/queue", "#3fb950"),
        ("$", "curl -X POST /v1/transfers \\", acc),
        ("", "  -H 'Idempotency-Key: 7f3a…'", "#8b949e"),
        ("", "HTTP/1.1 201 Created", "#e6e8eb"),
        ("", '{"status":"settled","amount":"150.00"}', "#c9d1d9"),
        ("$", "# mesma chave de novo", "#6e7681"),
        ("", "HTTP/1.1 200 OK  (replay idempotente)", "#febc2e"),
        ("$", "docker compose ps", acc),
        ("", "postgres  keycloak  localstack(sqs)  api", "#8b949e"),
    ]
    for i, (p, l, c) in enumerate(lines):
        y = 130 + i * 44
        if p:
            b += text(70, y, "➜", 17, acc, 700, MONO)
        b += text(100, y, l.replace("<", "&lt;"), 17, c, 400, MONO)
    b += card(670, 80, 490, 630)
    b += text(700, 124, "LEDGER", 13, acc, 700, MONO) + text(700, 160, "Partidas dobradas", 24, weight=700)
    b += text(700, 210, "CONTA", 11, "#6e7681", 700) + text(940, 210, "DÉBITO", 11, "#6e7681", 700) + text(1130, 210, "CRÉDITO", 11, "#6e7681", 700, anchor="end")
    rows = [("wallet:alice", "150.00", ""), ("wallet:bob", "", "150.00"), ("wallet:bob", "40.00", ""), ("fees:house", "", "40.00"), ("wallet:carol", "75.50", ""), ("wallet:alice", "", "75.50")]
    for i, (a, d, c) in enumerate(rows):
        y = 256 + i * 52
        b += f'<line x1="700" x2="1130" y1="{y-30}" y2="{y-30}" stroke="#222831"/>'
        b += text(700, y, a, 15, "#c9d1d9", 400, MONO) + text(940, y, d, 15, "#ff7b72", 600, MONO) + text(1130, y, c, 15, "#3fb950", 600, MONO, "end")
    b += f'<rect x="700" y="590" width="430" height="80" rx="12" fill="{acc}" fill-opacity=".1" stroke="{acc}" stroke-opacity=".4"/>'
    b += text(724, 624, "Σ débitos = Σ créditos", 18, acc, 700, MONO) + text(724, 652, "invariante verificada por transação", 13, "#8b949e")
    return frame(acc, "jungle-gaming-backend · Go 1.24", b, "#0d1014")


# ---------- Agente de IA ----------
def agente():
    acc = "#8ab4f8"
    b = ""
    def bubble(x, y, w, h, fill, lines, color="#e6e8eb", fam=SANS, size=16):
        s = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="18" fill="{fill}"/>'
        for i, l in enumerate(lines):
            s += text(x + 22, y + 34 + i * 26, l, size, color, 400, fam)
        return s
    b += text(60, 104, "Assistente da loja", 24, weight=700) + pill(300, 86, "Gemini · function calling", acc)
    b += bubble(640, 140, 500, 70, "#2b3445", ["Tem violão folk até R$ 1.500 em estoque?"])
    b += bubble(60, 236, 620, 132, "#11161d", ['→ buscar_produtos(categoria="violão",', '     tipo="folk", preco_max=1500)', '← 2 resultados · estoque OK'], "#9ecbff", MONO, 15)
    b += bubble(60, 392, 700, 150, "#161b22", ["Sim! Encontrei 2 opções em estoque:", "• Folk cutaway com captação · R$ 1.290", "• Folk tampo maciço · R$ 1.450", "Quer que eu compare as especificações?"])
    b += bubble(640, 566, 500, 70, "#2b3445", ["Compara os dois primeiros."])
    b += card(840, 240, 300, 300)
    b += text(864, 276, "TOOLS", 12, acc, 700, MONO)
    for i, t in enumerate(["buscar_produtos()", "ler_catalogo_pdf()", "comparar_itens()", "consultar_estoque()"]):
        b += text(864, 316 + i * 40, t, 15, "#c9d1d9", 400, MONO)
    b += text(864, 506, "testes com pytest", 14, "#3fb950", 600, MONO)
    return frame(acc, "emporio-da-musica-agent", b)


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for name, fn in [("reembolsos", reembolsos), ("avaliacoes", avaliacoes), ("ape", ape), ("ledger", ledger), ("agente", agente)]:
        (OUT / f"{name}.svg").write_text(fn(), encoding="utf-8")
        print("ok", name)
