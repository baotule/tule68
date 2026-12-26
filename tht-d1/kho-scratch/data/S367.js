makeLesson("S367", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Khách",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "go",
        -160,
        -30
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Khách",
        [
          "mod",
          [
            "+",
            [
              "var",
              "Khách"
            ],
            1
          ],
          4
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
            "var",
            "Khách"
          ],
          3
        ],
        [
          [
            "glide",
            0.5,
            120,
            -30
          ],
          [
            "push",
            "Bến 3",
            "Dãy"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Khách"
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
          "var",
          "Khách"
        ],
        2
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Khách": 3,
    "x": 120,
    "list": "Bến 3"
  },
  "hint": "Bến 4:Thử sức chứa 4 khách.",
  "positions": [
    [
      -160,
      -30
    ],
    [
      130,
      -125
    ],
    [
      120,
      35
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    27,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bến cần đúng 3 khách. Bấm Xe nhỏ đưa từng khách lên; nếu quá 3, bấm thêm sẽ quay lại 0. Bấm Thuyền chỉ khi đủ 3 mới đi tới bến và ghi đủ khách. Cờ xanh đặt lại.",
    "call": "Hiện danh sách bến đã đón đủ",
    "alt": 4,
    "gestures": [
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
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "delay": 0.8
          }
        ],
        "expect": {
          "Khách": 3,
          "x": 120,
          "list": "Bến 3"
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
          },
          {
            "delay": 0.8
          }
        ],
        "expect": {
          "Khách": 2,
          "x": -160,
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
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "delay": 0.8
          }
        ],
        "expect": {
          "Khách": 0,
          "x": -160,
          "list": ""
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      6,
      6,
      145,
      90
    ]
  },
  "varPositions": {
    "Khách": [
      190,
      6
    ]
  }
});
