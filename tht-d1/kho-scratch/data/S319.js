makeLesson("S319", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Lối",
        1
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Lối",
        [
          "-",
          3,
          [
            "var",
            "Lối"
          ]
        ]
      ],
      [
        "nextCostume"
      ]
    ],
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        -140,
        -50
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Lối"
          ],
          1
        ],
        [
          [
            "glide",
            0.5,
            140,
            -50
          ]
        ],
        [
          [
            "say",
            "Không an toàn!"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Lối"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        3,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Lối"
        ],
        2
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Lối": 1,
    "x": 140,
    "y": -50
  },
  "hint": "Hai bờ:Thêm thử một lá xanh nữa.",
  "positions": [
    [
      -140,
      -50
    ],
    [
      180,
      -125
    ],
    [
      15,
      -50
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    25,
    100
  ],
  "layers": [
    4,
    3,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Lá chọn xanh hoặc úa. Bấm Ếch để nhảy: lá xanh là lối an toàn tới bờ phải, lá úa không cho qua và Ếch ở bờ trái. Cờ xanh mở lại.",
    "call": "Qua bờ chỉ khi chọn lá xanh",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 0.8
          }
        ],
        "expect": {
          "Lối": 1,
          "x": 140,
          "y": -50
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 0
          },
          {
            "delay": 0.8
          }
        ],
        "expect": {
          "Lối": 2,
          "x": -140,
          "say": "Không an toàn!"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          },
          {
            "delay": 0.8
          }
        ],
        "expect": {
          "Lối": 1,
          "x": 140,
          "thirdWear": 1
        }
      }
    ]
  }
});
