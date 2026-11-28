"""Komplett-Update: Deka-Fondsdaten, Kurse (inkl. Sparklines und Heatmaps) und Wirtschaftsnachrichten.
Aufruf: python3 tools/alles.py"""
import subprocess, sys, os, time
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
t0 = time.time()
for s in ('refresh_deka.py', 'update.py', 'kgv.py', 'nachrichten.py'):
    subprocess.run([sys.executable, os.path.join(ROOT, 'tools', s)], check=False)
print(f'Fertig in {time.time() - t0:.0f} s')
