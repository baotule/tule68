makeLesson("S116", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Còn",
        0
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
            "Còn"
          ],
          0
        ],
        [
          [
            "set",
            "Còn",
            4
          ],
          [
            "send",
            "Quay"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "dir",
        0
      ]
    ],
    [
      2,
      [
        "receive",
        "Quay"
      ],
      [
        "dir",
        0
      ],
      [
        "repeat",
        4,
        [
          [
            "wait",
            0.6
          ],
          [
            "turn",
            90
          ],
          [
            "add",
            "Còn",
            -1
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Còn"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        3,
        3
      ],
      "kind": "variable",
      "wrong": [
        "repeat",
        3,
        [
          [
            "wait",
            0.6
          ],
          [
            "turn",
            90
          ],
          [
            "add",
            "Còn",
            -1
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Còn": 0,
    "thirdDir": 0
  },
  "hint": "Chia khác:Thử 6 mốc, mỗi góc 60 độ.",
  "positions": [
    [
      -145,
      -25
    ],
    [
      75,
      -25
    ],
    [
      75,
      -25
    ]
  ],
  "upright": false,
  "sizes": [
    42,
    95,
    95
  ],
  "layers": [
    3,
    1,
    2
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Đồng hồ: kim dài quay 90 độ mỗi 0,6 giây, đủ bốn mốc thì dừng. Bấm giữa lượt không mở lượt thứ hai; bấm sau khi dừng để chạy lại đủ 4 mốc. Còn là số mốc chưa quay.",
    "call": "Kim dừng cùng mốc cuối",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 2.9
          }
        ],
        "expect": {
          "Còn": 0,
          "thirdDir": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 0.84
          }
        ],
        "expect": {
          "Còn": 3,
          "thirdDir": 90
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 0.8
          },
          {
            "actor": 0
          },
          {
            "delay": 2.2
          }
        ],
        "expect": {
          "Còn": 0,
          "thirdDir": 0
        }
      }
    ]
  },
  "rotationStyle": "all around"
});
