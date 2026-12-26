makeLesson("S362", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Tầng",
        1
      ],
      [
        "set",
        "Buổi",
        1
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Buổi",
        [
          "-",
          3,
          [
            "var",
            "Buổi"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Buổi"
          ],
          [
            "var",
            "Tầng"
          ]
        ],
        [
          [
            "say",
            [
              "item",
              [
                "var",
                "Buổi"
              ],
              "Lời"
            ]
          ],
          [
            "add",
            "Tầng",
            1
          ]
        ],
        [
          [
            "say",
            "Nhầm"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "flag"
      ]
    ]
  ],
  "vars": [
    "Tầng",
    "Buổi"
  ],
  "lists": {
    "Lời": [
      "Chào buổi sáng",
      "Chào buổi chiều"
    ]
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
          "var",
          "Buổi"
        ],
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Tầng": 3,
    "Buổi": 2,
    "say": "Chào buổi chiều"
  },
  "hint": "Chỉ nhận sáng:Thay tầng hiện tại bằng 1.",
  "positions": [
    [
      -100,
      -50
    ],
    [
      140,
      20
    ],
    [
      20,
      -20
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    40
  ],
  "layers": [
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Tầng 1 cần lời chào sáng (buổi 1), tầng 2 cần lời chào chiều (buổi 2). Bấm Bạn nhỏ đổi buổi. Bấm Cửa mặt trời để thử lời chào; đúng thì lên tầng sau, sai thì giữ tầng. Tầng 3 nghĩa là đã chào cả hai buổi.",
    "call": "Cửa cuối phát lại lời chào đã học",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 0
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Tầng": 3,
          "Buổi": 2,
          "say": "Chào buổi chiều"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Tầng": 1,
          "Buổi": 2,
          "say": "Nhầm"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Tầng": 2,
          "Buổi": 1,
          "say": "Nhầm"
        }
      }
    ]
  }
});
