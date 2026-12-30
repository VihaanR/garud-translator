/**
 * Main Test Runner for Airport Porter Translator (Feature P4).
 * Executes all automated test suites:
 * 1. Translation Service Tests (Synchronous & Phrasebook)
 * 2. Async Translation Pipeline Tests (ML Kit / Neural / Lexicon / Fallback)
 * 3. Language Swap & Bidirectional Round-Trip Tests
 * 4. On-Device AI Neural Engine Tests
 * 5. Offline Model Manager Tests
 */

import {
  runTranslationServiceTests,
  runAsyncTranslationServiceTests,
} from './translationService.test';
import { runLanguageSwapTests } from './languageSwap.test';
import { runAiModelEngineTests } from './aiModelEngine.test';
import { runModelManagerTests } from './modelManager.test';
import { runBidirectionalPairsTests } from './bidirectionalPairs.test';

export interface TestSuiteSummary {
  suiteName: string;
  passed: number;
  failed: number;
  errors: string[];
}

export interface CompleteTestReport {
  totalPassed: number;
  totalFailed: number;
  allErrors: string[];
  suites: TestSuiteSummary[];
  success: boolean;
}

export async function runAllAirportTranslateTests(): Promise<CompleteTestReport> {
  console.log('====================================================');
  console.log('RUNNING AIRPORT PORTER TRANSLATOR AUTOMATED TEST SUITE');
  console.log('Supported languages: EN, HI, MR, TA, BN');
  console.log('====================================================\n');

  const suites: TestSuiteSummary[] = [];

  // Suite 1: Sync Translation Service & Phrasebook Tests
  console.log('▶ Suite 1: Translation Service & Phrasebook Tests...');
  const s1 = runTranslationServiceTests();
  suites.push({ suiteName: 'Translation Service & Phrasebook', ...s1 });
  console.log(`  Passed: ${s1.passed}, Failed: ${s1.failed}`);

  // Suite 2: Async Translation Pipeline & Fallback Tests
  console.log('\n▶ Suite 2: Async Translation Pipeline & Fallback Tests...');
  const s2 = await runAsyncTranslationServiceTests();
  suites.push({ suiteName: 'Async Pipeline & Fallback', ...s2 });
  console.log(`  Passed: ${s2.passed}, Failed: ${s2.failed}`);

  // Suite 3: Language Swap & Round-Trip Tests
  console.log('\n▶ Suite 3: Language Swap & Round-Trip Tests...');
  const s3 = await runLanguageSwapTests();
  suites.push({ suiteName: 'Language Swap & Round-Trip', ...s3 });
  console.log(`  Passed: ${s3.passed}, Failed: ${s3.failed}`);

  // Suite 4: AI Model Engine Tests
  console.log('\n▶ Suite 4: On-Device AI Neural Engine Tests...');
  const s4 = await runAiModelEngineTests();
  suites.push({ suiteName: 'On-Device AI Neural Engine', ...s4 });
  console.log(`  Passed: ${s4.passed}, Failed: ${s4.failed}`);

  // Suite 5: Model Manager Tests
  console.log('\n▶ Suite 5: Offline Model Manager Tests...');
  const s5 = await runModelManagerTests();
  suites.push({ suiteName: 'Offline Model Manager', ...s5 });
  console.log(`  Passed: ${s5.passed}, Failed: ${s5.failed}`);

  // Suite 6: 20-Pair Bidirectional Matrix Tests
  console.log('\n▶ Suite 6: 20-Pair Bidirectional Matrix Tests...');
  const s6 = runBidirectionalPairsTests();
  suites.push({ suiteName: '20-Pair Bidirectional Matrix', ...s6 });
  console.log(`  Passed: ${s6.passed}, Failed: ${s6.failed}`);

  const totalPassed = suites.reduce((acc, s) => acc + s.passed, 0);
  const totalFailed = suites.reduce((acc, s) => acc + s.failed, 0);
  const allErrors = suites.flatMap((s) => s.errors);
  const success = totalFailed === 0;

  console.log('\n====================================================');
  console.log(`TEST SUMMARY: ${totalPassed} passed, ${totalFailed} failed`);
  if (success) {
    console.log('STATUS: ALL TESTS PASSED SUCCESSFULLY! ✓');
  } else {
    console.log(`STATUS: FAILED with ${totalFailed} error(s) ✗`);
    allErrors.forEach((e) => console.log('  ' + e));
  }
  console.log('====================================================\n');

  return {
    totalPassed,
    totalFailed,
    allErrors,
    suites,
    success,
  };
}

// Self-invoking trigger when run directly
if (typeof require !== 'undefined' && typeof module !== 'undefined' && (require as any).main === module) {
  runAllAirportTranslateTests()
    .then((report) => {
      if (!report.success) {
        process.exit(1);
      }
    })
    .catch((err) => {
      console.error('Fatal test execution error:', err);
      process.exit(1);
    });
}
