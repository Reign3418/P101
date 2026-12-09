import { useState, useEffect, useRef } from 'react';

export function usePyodide() {
  const [isReady, setIsReady] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const pyodideRef = useRef(null);

  useEffect(() => {
    let mounted = true;

    async function loadEngine() {
      try {
        if (!window.loadPyodide) {
          let attempts = 0;
          while (!window.loadPyodide && attempts < 40) {
            await new Promise(r => setTimeout(r, 250));
            attempts++;
          }
          if (!window.loadPyodide) {
            throw new Error("Pyodide script not detected on window.");
          }
        }

        const pyodide = await window.loadPyodide({
          indexURL: "https://cdn.jsdelivr.net/pyodide/v0.26.2/full/"
        });

        // Pre-populate Pyodide virtual filesystem with course starter files (Modules 7.1, 7.2, 8.1, 10.1, 10.2 & 11.2 public NC OSBM data)
        try {
          const starterFiles = {
            'shop_notes_1.txt': 'Check oil level before road test.\nBrake pads look good.\nCheck tire pressure after service.\n',
            'shop_notes_2.txt': 'Coolant hose replaced.\nCheck coolant level tomorrow.\nBattery test completed.\n',
            'shop_notes_3.txt': 'Customer reported vibration.\nCheck front tires and alignment.\nRoad test completed.\n',
            'maintenance_a.txt': 'coolant hose,completed\nbattery,needs attention\noil level,completed\nbrake pads,needs attention\n',
            'maintenance_b.txt': 'tire pressure,completed\nair filter,completed\nbattery,completed\n',
            'maintenance_c.txt': 'coolant level,needs attention\nwiper blades,completed\nheadlight,needs attention\n',
            'learning_python.txt': 'In Python you can store data in variables.\nIn Python you can model real systems with classes.\nIn Python you can persist records to disk files.\n',
            'pi_digits.txt': '3.1415926535\n  8979323846\n  2643383279\n',
            'discount.py': 'def calculate_discount(price, member):\n    """Return the price after a 10% member discount."""\n    if member:\n        return price * 0.90\n    return price\n',
            'test_discount.py': 'from discount import calculate_discount\n\ndef test_member_discount():\n    assert calculate_discount(100, True) == 90\n\ndef test_nonmember_price():\n    assert calculate_discount(100, False) == 100\n\ndef test_zero_price():\n    assert calculate_discount(0, True) == 0\n',
            'vehicle_rules.py': 'def speed_warning(speed):\n    return speed >= 70\n\ndef battery_safe(temp):\n    return 20 <= temp <= 45\n\ndef tire_status(psi):\n    if psi < 30:\n        return "Low"\n    elif psi <= 35:\n        return "Normal"\n    return "High"\n\ndef can_enter_sport_mode(speed, battery, critical_warning):\n    return speed < 100 and battery >= 20 and not critical_warning\n',
            'test_vehicle_rules.py': 'import pytest\nfrom vehicle_rules import speed_warning, battery_safe, tire_status, can_enter_sport_mode\n\n@pytest.mark.parametrize("speed, expected", [(69, False), (70, True), (71, True)])\ndef test_speed_warning(speed, expected):\n    assert speed_warning(speed) == expected\n',
            'test_validation_logic.py': 'def sequence_ok(previous, current, max_count=16):\n    return current == (previous + 1) % max_count\n\ndef test_normal_sequence():\n    assert sequence_ok(7, 8)\n\ndef test_wraparound():\n    assert sequence_ok(15, 0)\n\ndef test_missing_message():\n    assert not sequence_ok(7, 9)\n',
            'NC_OSBM_Population_2020_2024_ClassData.csv': [
              'county,pop_2020,pop_2024,numeric_change,growth_pct,births,deaths,natural_change,net_migration',
              'Alamance,171476,185080,13604,7.9,8174,8365,-191,13795',
              'Anson,22050,21900,-150,-0.7,1127,1500,-373,223',
              'Ashe,26586,26431,-155,-0.6,881,1736,-855,700',
              'Brunswick,136689,169448,32759,24.0,4849,8221,-3372,36131',
              'Buncombe,269425,279533,10108,3.8,10134,12913,-2779,12887',
              'Chatham,76255,82975,6720,8.8,2899,3595,-696,7416',
              'Cumberland,334730,341758,7028,2.1,21990,13999,7991,-963',
              'Durham,324863,343108,18245,5.6,17503,10142,7361,10884',
              'Forsyth,382606,399059,16453,4.3,18838,17586,1252,15201',
              'Guilford,541242,555569,14327,2.6,24697,22910,1787,12540',
              'Harnett,133556,143338,9782,7.3,7992,5626,2366,7416',
              'Johnston,216001,247249,31248,14.5,11843,8361,3482,27766',
              'Lee,63286,68635,5349,8.5,3349,3148,201,5148',
              'Mecklenburg,1115535,1204215,88680,7.9,63975,31713,32262,56418',
              'New Hanover,225704,244809,19105,8.5,9228,9988,-760,19865',
              'Orange,148707,153756,5049,3.4,4924,4043,881,4168',
              'Wake,1129352,1235748,106396,9.4,55421,29184,26237,80159'
            ].join('\n') + '\n'
          };
          for (const [name, content] of Object.entries(starterFiles)) {
            pyodide.FS.writeFile(name, content);
          }
        } catch (fsErr) {
          console.warn("Virtual FS starter file notice:", fsErr);
        }

        if (mounted) {
          pyodideRef.current = pyodide;
          setIsReady(true);
          setIsLoading(false);
        }
      } catch (err) {
        if (mounted) {
          console.warn("Pyodide loading notice:", err);
          setError(err.message);
          setIsLoading(false);
        }
      }
    }

    loadEngine();

    return () => { mounted = false; };
  }, []);

  const executeCode = async (code, testVar = null, expectedVal = null) => {
    const startTime = performance.now();

    if (!pyodideRef.current) {
      // Engine not ready — block grading entirely to prevent false-pass
      return {
        success: false,
        passed: false,
        stdout: '',
        actualVal: null,
        expectedVal,
        elapsed: Math.round(performance.now() - startTime),
        engine: 'pending',
        pendingMessage: 'Python engine is still loading. Please wait a moment and try again.'
      };
    }

    const processedCode = preprocessCode(code);
    const pyodide = pyodideRef.current;
    try {
      // Auto-load packages like numpy, scipy, matplotlib on demand if imported
      if (pyodide.loadPackagesFromImports) {
        try {
          await pyodide.loadPackagesFromImports(processedCode);
        } catch (pkgErr) {
          console.warn("Pyodide package autoload notice:", pkgErr);
        }
      }

      // Run user code in an isolated namespace to prevent global bleed between reps/cells
      const sandboxSetup = `
import sys, io, builtins
_p101_sandbox = {}
_p101_out = io.StringIO()
_p101_old_stdout = sys.stdout
_p101_old_stderr = sys.stderr
sys.stdout = _p101_out
sys.stderr = _p101_out
try:
    exec(compile(${JSON.stringify(processedCode)}, '<rep>', 'exec'), {'__builtins__': builtins, **_p101_sandbox}, _p101_sandbox)
finally:
    _p101_captured = _p101_out.getvalue()
    sys.stdout = _p101_old_stdout
    sys.stderr = _p101_old_stderr
`;
      // Timeout protection against infinite loops (10 second limit)
      let timeoutId;
      const runPromise = pyodide.runPythonAsync(sandboxSetup);
      const timeoutPromise = new Promise((_, reject) => {
        timeoutId = setTimeout(() => {
          reject(new Error("Execution timed out (10s limit exceeded). Check for infinite while/for loops or blocking operations."));
        }, 10000);
      });

      try {
        await Promise.race([runPromise, timeoutPromise]);
      } finally {
        clearTimeout(timeoutId);
      }

      const stdout = pyodide.globals.get('_p101_captured') || '';
      const elapsed = Math.round(performance.now() - startTime);

      let passed = true;
      let actualVal = null;

      if (testVar) {
        try {
          // Read from the sandbox dict, not global namespace
          const sandbox = pyodide.globals.get('_p101_sandbox');
          actualVal = sandbox && sandbox.get ? sandbox.get(testVar) : pyodide.globals.get(testVar);
          if (expectedVal !== null && actualVal !== undefined) {
            const actStr = String(actualVal).trim();
            const expStr = String(expectedVal).trim();

            // 1. Direct string comparison (case-insensitive)
            if (actStr.toLowerCase() === expStr.toLowerCase()) {
              passed = true;
            } else {
              // 2. Numeric equality (handles float/int like 4 vs 4.0, 60.0 vs 60.00)
              const actNum = parseFloat(actStr);
              const expNum = parseFloat(expStr);
              if (!isNaN(actNum) && !isNaN(expNum) && Math.abs(actNum - expNum) < 0.0001) {
                passed = true;
              } else {
                // 3. Normalized list/collection representations (quotes and spacing)
                const normAct = actStr.replace(/"/g, "'").replace(/\s*,\s*/g, ', ');
                const normExp = expStr.replace(/"/g, "'").replace(/\s*,\s*/g, ', ');
                if (normAct.toLowerCase() === normExp.toLowerCase()) {
                  passed = true;
                } else {
                  passed = false;
                }
              }
            }
          } else {
            passed = actualVal !== undefined && actualVal !== null;
          }
        } catch (e) {
          passed = false;
        }
      }

      return {
        success: true,
        passed,
        stdout: String(stdout),
        actualVal: actualVal !== undefined && actualVal !== null ? String(actualVal) : null,
        expectedVal: expectedVal ? String(expectedVal) : null,
        elapsed,
        engine: 'pyodide'
      };
    } catch (err) {
      const elapsed = Math.round(performance.now() - startTime);
      return {
        success: false,
        passed: false,
        error: parsePythonError(err.message),
        rawError: err.message,
        elapsed,
        engine: 'pyodide'
      };
    }
  };

  return { isReady, isLoading, error, executeCode };
}

function parsePythonError(msg) {
  if (msg.includes('Execution timed out') || msg.includes('timed out')) {
    return {
      type: 'TimeoutError',
      summary: 'Execution exceeded the 10-second safety limit. Check your code for infinite while or for loops.',
      details: msg
    };
  }
  if (msg.includes('SyntaxError')) {
    return {
      type: 'SyntaxError',
      summary: 'Python could not understand your syntax. Check for missing colons (:), unclosed quotes, or unbalanced parentheses ().',
      details: msg
    };
  }
  if (msg.includes('IndentationError')) {
    return {
      type: 'IndentationError',
      summary: 'Indentation mismatch. In Python, blocks inside if statements, loops, or functions must be consistently indented with 4 spaces.',
      details: msg
    };
  }
  if (msg.includes('TypeError')) {
    return {
      type: 'TypeError',
      summary: 'Data type mismatch (e.g. attempting to do math on a string or calling a non-function). Convert your values!',
      details: msg
    };
  }
  if (msg.includes('NameError')) {
    return {
      type: 'NameError',
      summary: 'A variable or function was referenced before it was defined or misspelled.',
      details: msg
    };
  }
  if (msg.includes('ZeroDivisionError')) {
    return {
      type: 'ZeroDivisionError',
      summary: 'Division by zero is mathematically undefined. Guard against zero inputs!',
      details: msg
    };
  }
  return {
    type: 'RuntimeError',
    summary: 'Execution encountered an unexpected issue.',
    details: msg
  };
}

// Pre-process Jupyter shell magics (e.g. %%writefile, !pytest, !pip) for Pyodide WebAssembly runtime
function preprocessCode(rawCode) {
  if (!rawCode) return '';
  let c = rawCode.trim();

  // 1. Jupyter %%writefile <filename> (allows optional leading # comment lines)
  const wfMatch = c.match(/^(?:\s*#[^\n]*\r?\n)*\s*%%writefile\s+([^\s\r\n]+)\r?\n([\s\S]*)$/);
  if (wfMatch) {
    const filename = wfMatch[1];
    const fileContent = wfMatch[2];
    const modStem = filename.replace(/\.py$/i, '');
    return `import sys, importlib\nwith open(${JSON.stringify(filename)}, "w", encoding="utf-8") as _wf:\n    _wf.write(${JSON.stringify(fileContent)})\nimportlib.invalidate_caches()\nsys.modules.pop(${JSON.stringify(modStem)}, None)\nprint(${JSON.stringify(`Writing ${filename}`)})`;
  }

  // 2. Jupyter pytest invocation (!python -m pytest or !pytest)
  if (/^\s*!\s*(?:python\s+-m\s+)?pytest\b/m.test(c)) {
    c = c.replace(/^\s*!\s*(?:python\s+-m\s+)?pytest\s*(.*)$/gm, (_, argsStr) => {
      const rawArgs = (argsStr || '').trim().split(/\s+/).filter(Boolean);
      const args = rawArgs.length > 0 ? rawArgs : ['-q'];
      if (!args.includes('-s') && !args.some(a => a.startsWith('--capture'))) {
        args.push('--capture=sys');
      }
      return `import os, sys, importlib, pytest\nimportlib.invalidate_caches()\n_cwd = os.getcwd()\nfor _m, _mod in list(sys.modules.items()):\n    _mf = getattr(_mod, '__file__', '') or ''\n    if _m.startswith('test_') or _mf.startswith(_cwd):\n        sys.modules.pop(_m, None)\npytest.main(${JSON.stringify(args)})`;
    });
  }

  // 3. Jupyter pip install invocation (!python -m pip install, !pip -q install, or !pip install)
  if (/^\s*!\s*(?:python\s+-m\s+)?pip\s+(?:-[^\s]+\s+)*install\b/m.test(c)) {
    c = c.replace(/^\s*!\s*(?:python\s+-m\s+)?pip\s+(?:-[^\s]+\s+)*install\s*(.*)$/gm, (_, pkgs) => {
      const msg = `Requirement already satisfied in Pyodide: ${(pkgs || '').trim()}`;
      return `print(${JSON.stringify(msg)})`;
    });
  }

  return c;
}
