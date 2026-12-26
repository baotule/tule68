makeLesson("S381", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Tách",
        0
      ],
      [
        "set",
        "Còn",
        1
      ],
      [
        "set",
        "Trời",
        0
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        0,
        70
      ],
      [
        "size",
        95
      ],
      [
        "wear",
        "Một"
      ],
      [
        "show"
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
            "Tách"
          ],
          0
        ],
        [
          [
            "set",
            "Tách",
            1
          ],
          [
            "set",
            "Còn",
            2
          ],
          [
            "go",
            -80,
            70
          ],
          [
            "clone",
            "_myself_"
          ],
          [
            "go",
            80,
            70
          ],
          [
            "clone",
            "_myself_"
          ],
          [
            "hide"
          ]
        ],
        [
          [
            "add",
            "Còn",
            -1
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
                "Trời",
                1
              ],
              [
                "send",
                "Nắng"
              ]
            ]
          ],
          [
            "remove"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "start"
      ],
      [
        "size",
        52
      ],
      [
        "wear",
        "Hai"
      ],
      [
        "show"
      ]
    ],
    [
      1,
      [
        "receive",
        "Nắng"
      ],
      [
        "say",
        "Trời nắng"
      ],
      [
        "wear",
        "Hai"
      ]
    ]
  ],
  "vars": [
    "Tách",
    "Còn",
    "Trời"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        3,
        2
      ],
      "kind": "variable",
      "wrong": [
        "size",
        95
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Tách": 1,
    "Còn": 2,
    "Trời": 0,
    "cloudCount": 2,
    "cloudSmall": 2,
    "thirdVisible": 0
  },
  "hint": "Ba mây nhỏ:Thử vị trí giữa và hai phía.",
  "positions": [
    [
      -145,
      -90
    ],
    [
      145,
      -90
    ],
    [
      0,
      70
    ]
  ],
  "upright": true,
  "sizes": [
    28,
    28,
    95
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Mây lớn để tách thành hai mây nhỏ ở hai bên. Bấm từng mây nhỏ để dọn; chỉ khi hết cả hai, Bướm báo nắng. Cờ xanh chỉ có một mây lớn.",
    "call": "Đếm số lần tách để lộ nắng",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          }
        ],
        "expect": {
          "Tách": 1,
          "Còn": 2,
          "Trời": 0,
          "cloudCount": 2,
          "cloudSmall": 2,
          "thirdVisible": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "point": [
              -80,
              70
            ],
            "name": "Mây"
          }
        ],
        "expect": {
          "Tách": 1,
          "Còn": 1,
          "Trời": 0,
          "cloudCount": 1,
          "cloudSmall": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "point": [
              -80,
              70
            ],
            "name": "Mây"
          },
          {
            "point": [
              80,
              70
            ],
            "name": "Mây"
          }
        ],
        "expect": {
          "Tách": 1,
          "Còn": 0,
          "Trời": 1,
          "cloudCount": 0,
          "otherWear": 2
        }
      }
    ]
  },
  "printCompact": true
});
