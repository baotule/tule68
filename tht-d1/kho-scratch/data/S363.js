makeLesson("S363", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Số",
        1
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "go",
        -110,
        -65
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Số",
        [
          "+",
          [
            "mod",
            [
              "var",
              "Số"
            ],
            4
          ],
          1
        ]
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "mod",
            [
              "var",
              "Số"
            ],
            2
          ],
          1
        ],
        [
          [
            "push",
            [
              "var",
              "Số"
            ],
            "Dãy"
          ],
          [
            "dx",
            35
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Số"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        2,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "mod",
          [
            "var",
            "Số"
          ],
          2
        ],
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Số": 1,
    "x": -75,
    "list": "1"
  },
  "hint": "Số 1..6:Đổi số lượng viên.",
  "positions": [
    [
      -110,
      -65
    ],
    [
      0,
      90
    ],
    [
      135,
      -65
    ]
  ],
  "upright": true,
  "sizes": [
    30,
    28,
    75
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Ngọc đổi số từ 1 đến 4. Bấm Ếch để thử viên ngọc; chỉ số lẻ ghi vào bộ sưu tập và Ếch nhảy thêm một bước về lá sen. Số chẵn giữ nguyên.",
    "call": "Bộ sưu tập giữ các số lẻ đã qua",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          }
        ],
        "expect": {
          "Số": 1,
          "x": -75,
          "list": "1"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Số": 2,
          "x": -110,
          "list": ""
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Số": 3,
          "x": -75,
          "list": "3"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      280,
      95,
      130,
      120
    ]
  }
});
