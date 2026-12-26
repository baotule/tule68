makeLesson("S115", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Mẫu",
        1
      ],
      [
        "set",
        "Thẻ",
        1
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Mẫu",
        [
          "-",
          3,
          [
            "var",
            "Mẫu"
          ]
        ]
      ],
      [
        "wear",
        [
          "var",
          "Mẫu"
        ]
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Thẻ",
        [
          "-",
          3,
          [
            "var",
            "Thẻ"
          ]
        ]
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Thẻ"
          ],
          [
            "var",
            "Mẫu"
          ]
        ],
        [
          [
            "say",
            "Có"
          ]
        ],
        [
          [
            "say",
            "Không"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Mẫu",
    "Thẻ"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        2,
        3,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Thẻ"
        ],
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Mẫu": 2,
    "Thẻ": 2,
    "say": "Có",
    "wear": 2
  },
  "hint": "Mức thứ ba:Thử đổi mẫu và thẻ sang 3 mức.",
  "positions": [
    [
      -115,
      -10
    ],
    [
      115,
      -10
    ]
  ],
  "upright": true,
  "sizes": [
    55,
    55
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Đèn đổi mức mẫu 1 hoặc 2. Bấm Bạn nhỏ đổi số lựa chọn 1 hoặc 2; Bạn nhỏ báo Có hoặc Không theo mức đèn hiện tại. Đèn đổi trạng thái hiển thị thật.",
    "call": "Bạn nhỏ báo đúng khi trùng mức",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Mẫu": 2,
          "Thẻ": 2,
          "say": "Có",
          "wear": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          }
        ],
        "expect": {
          "Mẫu": 1,
          "Thẻ": 2,
          "say": "Không"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Mẫu": 1,
          "Thẻ": 1,
          "say": "Có",
          "wear": 1
        }
      }
    ]
  }
});
