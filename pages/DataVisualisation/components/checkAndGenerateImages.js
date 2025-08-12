
export default async function checkAndGenerateImages({ setIsRunningScripts, setScriptStatus }) {
  try {
    const imageResponse = await fetch('/api/check-images');
    if (!imageResponse.ok) {
      console.error('Failed to check image folder');
      return;
    }

    const imageResult = await imageResponse.json();

    if (!imageResult.hasFiles) {
      console.log('Image folder is empty, running Python scripts...');
      setIsRunningScripts(true);
      setScriptStatus('Checking image folder...');

      setScriptStatus('Running Scatter.py...');
      try {
        const scatterResponse = await fetch('/api/run-script?script=Scatter.py');
        if (scatterResponse.ok) {
          const result = await scatterResponse.json();
          if (result.success) {
            console.log('Scatter.py executed successfully');
            setScriptStatus('Scatter.py completed successfully');
          } else {
            console.error('Failed to execute Scatter.py:', result.message);
            setScriptStatus('Scatter.py failed');
          }
        } else {
          console.error('Failed to execute Scatter.py');
          setScriptStatus('Scatter.py failed');
        }
      } catch (error) {
        console.error('Error running Scatter.py:', error);
        setScriptStatus('Scatter.py error');
      }

      setScriptStatus('Running Tornado.py...');
      try {
        const tornadoResponse = await fetch('/api/run-script?script=Tornado.py');
        if (tornadoResponse.ok) {
          const result = await tornadoResponse.json();
          if (result.success) {
            console.log('Tornado.py executed successfully');
            setScriptStatus('Tornado.py completed successfully');
          } else {
            console.error('Failed to execute Tornado.py:', result.message);
            setScriptStatus('Tornado.py failed');
          }
        } else {
          console.error('Failed to execute Tornado.py');
          setScriptStatus('Tornado.py failed');
        }
      } catch (error) {
        console.error('Error running Tornado.py:', error);
        setScriptStatus('Tornado.py error');
      }

      setTimeout(() => {
        setIsRunningScripts(false);
        setScriptStatus('');
      }, 3000);
    } else {
      console.log('Image folder is not empty, skipping Python script execution');
    }
  } catch (error) {
    console.error('Error checking image folder:', error);
    setIsRunningScripts(false);
    setScriptStatus('Error checking folder');
  }
}